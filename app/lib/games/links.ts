import type { Route } from 'next';
import type { Game } from '@/types/allTypes';

export function slugifyGameName(name: string | null | undefined, gameId: number | string): string {
    const slug = typeof name === 'string'
        ? name
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
        : '';

    return slug || `juego-${gameId}`;
}

export function buildGameSlug(game: Pick<Game, 'id' | 'name'>): string {
    return slugifyGameName(game.name, game.id);
}

function normalizeBasePath(basePath: string): string {
    if (!basePath || basePath === '/') {
        return '';
    }

    const prefixed = basePath.startsWith('/') ? basePath : `/${basePath}`;
    const trimmed = prefixed.endsWith('/') ? prefixed.slice(0, -1) : prefixed;

    return trimmed;
}

function withQuery(target: string, queryString?: string): string {
    if (!queryString) {
        return target;
    }

    const normalizedQuery = queryString.startsWith('?') ? queryString : `?${queryString}`;

    return `${target}${normalizedQuery}`;
}

export function buildGameDetailHref(
    basePath: string,
    gameId: number | string,
    queryString?: string,
    gameName?: string | null
): Route {
    const normalizedBase = normalizeBasePath(basePath);
    const gameSlug = slugifyGameName(gameName, gameId);
    const encodedSlug = encodeURIComponent(gameSlug);
    const targetBase = normalizedBase ? `${normalizedBase}/${encodedSlug}` : `/${encodedSlug}`;

    return withQuery(targetBase, queryString) as Route;
}

export function buildGamesListHref(basePath: string, queryString?: string): Route {
    const normalizedBase = normalizeBasePath(basePath);
    const targetBase = normalizedBase || '/';

    return withQuery(targetBase, queryString) as Route;
}
