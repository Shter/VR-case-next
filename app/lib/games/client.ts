import { supabaseClient } from '@/lib/supabase/client';
import type { Game } from '@/types/allTypes';
import { normalizeGame } from '@/lib/juegos/normalizers';
import { buildGameSlug } from '@/lib/games/links';

export async function fetchGameClientBySlug(rawSlug: string): Promise<Game> {
    const normalizedSlug = decodeURIComponent(rawSlug).trim().toLowerCase();

    if (!normalizedSlug) {
        throw new Error('invalid-game-id');
    }

    const { data, error } = await supabaseClient
        .from('games')
        .select('*');

    if (error) {
        throw error;
    }

    const game = (data ?? [])
        .map((item) => normalizeGame(item as Game))
        .find((candidate) => buildGameSlug(candidate) === normalizedSlug);

    if (!game) {
        throw new Error('not-found');
    }

    return game;
}
