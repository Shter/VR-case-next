import { cache } from 'react';
import { supabaseClient } from '@/lib/supabase/client';
import type { Game, GameFiltersState, Genre } from '@/types/allTypes';
import { normalizeGame } from '@/lib/juegos/normalizers';
import { MULTIPLAYER_FILTER_EXPRESSION, SOLO_FILTER_EXPRESSION } from '@/lib/juegos/playerCounts';
import { buildGameSlug } from '@/lib/games/links';

const DEFAULT_PAGE_LIMIT = 6;

export async function fetchGenres(): Promise<Genre[]> {
    const { data, error } = await supabaseClient
        .from('genres')
        .select('id, name')
        .order('name', { ascending: true });

    if (error) {
        console.error('[supabase] failed to fetch genres', error);
        throw new Error('No fue posible cargar los géneros disponibles.');
    }

    return (data ?? [])
        .map((item) => {
            const parsedId = typeof item.id === 'number'
                ? item.id
                : Number.parseInt(String(item.id), 10);

            if (Number.isNaN(parsedId)) {
                return null;
            }

            const candidateName = String(item.name ?? '').trim();

            return {
                id: parsedId,
                name: candidateName.length > 0 ? candidateName : `Género #${parsedId}`
            } satisfies Genre;
        })
        .filter((candidate): candidate is Genre => candidate !== null);
}

export async function fetchGamesPage(
    filters: GameFiltersState,
    limit: number = DEFAULT_PAGE_LIMIT,
    page: number = 1
): Promise<{ games: Game[]; total: number }> {
    const normalizedLimit = Math.max(limit, 1);
    const normalizedPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const rangeStart = (normalizedPage - 1) * normalizedLimit;
    const rangeEnd = rangeStart + normalizedLimit - 1;

    let query = supabaseClient
        .from('games')
        .select('*', { count: 'exact' })
        .order('name', { ascending: true })
        .range(rangeStart, rangeEnd);

    if (filters.genreIds.length > 0) {
        query = query.overlaps('genre', filters.genreIds);
    }

    if (filters.multiplayerFilter === 'multiplayer') {
        query = query.or(MULTIPLAYER_FILTER_EXPRESSION);
    } else if (filters.multiplayerFilter === 'solo') {
        query = query.or(SOLO_FILTER_EXPRESSION);
    }

    if (filters.searchTerm.trim().length >= 2) {
        query = query.ilike('name', `%${filters.searchTerm.trim()}%`);
    }

    const { data, error, count } = await query;

    if (error) {
        console.error('[supabase] failed to fetch games', error);
        throw new Error('No pudimos obtener la lista de juegos.');
    }

    const games = (data ?? []).map((item) => normalizeGame(item as Game));
    const total = typeof count === 'number' ? count : games.length;

    return { games, total };
}

async function fetchGameByIdInternal(rawId: string): Promise<Game | null> {
    const decodedId = decodeURIComponent(rawId.trim());

    if (!decodedId) {
        return null;
    }

    const isNumeric = /^\d+$/.test(decodedId);
    const queryValue = isNumeric ? Number(decodedId) : decodedId;

    const { data, error } = await supabaseClient
        .from('games')
        .select('*')
        .eq('id', queryValue)
        .maybeSingle();

    if (error) {
        console.error('[supabase] failed to fetch game by id', error);
        throw new Error('No pudimos cargar el detalle del juego.');
    }

    if (data) {
        return normalizeGame(data as Game);
    }

    if (!isNumeric) {
        const numericId = Number(decodedId);
        if (!Number.isNaN(numericId)) {
            const { data: numericData, error: numericError } = await supabaseClient
                .from('games')
                .select('*')
                .eq('id', numericId)
                .maybeSingle();

            if (numericError) {
                console.error('[supabase] failed fallback lookup', numericError);
                throw new Error('No pudimos cargar el detalle del juego.');
            }

            if (numericData) {
                return normalizeGame(numericData as Game);
            }
        }
    }

    return null;
}

export const getGameById = cache(fetchGameByIdInternal);

async function fetchAllGamesInternal(): Promise<Game[]> {
    const { data, error } = await supabaseClient
        .from('games')
        .select('*')
        .order('name', { ascending: true });

    if (error) {
        console.error('[supabase] failed to fetch all games', error);
        throw new Error('No pudimos cargar el catálogo de juegos.');
    }

    return (data ?? []).map((item) => normalizeGame(item as Game));
}

export const getAllGames = cache(fetchAllGamesInternal);

export async function getGameBySlug(slug: string): Promise<Game | null> {
    const normalizedSlug = decodeURIComponent(slug).trim().toLowerCase();

    if (!normalizedSlug) {
        return null;
    }

    const games = await getAllGames();
    return games.find((game) => buildGameSlug(game) === normalizedSlug) ?? null;
}
