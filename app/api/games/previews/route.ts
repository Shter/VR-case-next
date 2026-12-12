import { fetchExperiencePreview } from '@/lib/experiences/previews';
import type {
    GamePreview,
    GamePreviewError,
    GamePreviewRequestItem,
    GamePreviewsResponse
} from '@/types/allTypes';

const MAX_PREVIEW_BATCH_SIZE = 6;

function isPreviewRequestItem(value: unknown): value is GamePreviewRequestItem {
    if (!value || typeof value !== 'object') {
        return false;
    }

    const candidate = value as Partial<GamePreviewRequestItem>;
    const hasValidId = (typeof candidate.id === 'string' && candidate.id.trim().length > 0)
        || (typeof candidate.id === 'number' && Number.isFinite(candidate.id));

    if (!hasValidId || typeof candidate.sourceUrl !== 'string' || candidate.sourceUrl.trim().length === 0) {
        return false;
    }

    try {
        const sourceUrl = new URL(candidate.sourceUrl);
        const hostname = sourceUrl.hostname.toLowerCase();
        const isSupportedHost = hostname === 'meta.com'
            || hostname.endsWith('.meta.com')
            || hostname === 'oculus.com'
            || hostname.endsWith('.oculus.com');

        return (sourceUrl.protocol === 'http:' || sourceUrl.protocol === 'https:') && isSupportedHost;
    } catch {
        return false;
    }
}

export async function POST(request: Request) {
    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return Response.json({ error: 'El cuerpo de la solicitud no es válido.' }, { status: 400 });
    }

    const games = body && typeof body === 'object' && 'games' in body
        ? (body as { games?: unknown }).games
        : undefined;

    if (!Array.isArray(games) || games.length === 0 || games.length > MAX_PREVIEW_BATCH_SIZE) {
        return Response.json({ error: 'La solicitud debe incluir entre 1 y 6 juegos.' }, { status: 400 });
    }

    if (!games.every(isPreviewRequestItem)) {
        return Response.json({ error: 'Cada juego debe incluir un identificador y una URL válida.' }, { status: 400 });
    }

    const previews: GamePreview[] = [];
    const errors: GamePreviewError[] = [];

    await Promise.all(games.map(async (game) => {
        try {
            const preview = await fetchExperiencePreview(game.sourceUrl);

            previews.push({
                gameId: game.id,
                posterUrl: preview.posterUrl,
                description: preview.description,
                videoUrl: preview.videoUrl,
                sourceUrl: preview.canonicalUrl ?? game.sourceUrl,
                fetchedAt: new Date().toISOString()
            });
        } catch {
            errors.push({
                gameId: game.id,
                message: 'No se pudo cargar la vista previa del juego.'
            });
        }
    }));

    const response: GamePreviewsResponse = { previews };

    if (errors.length > 0) {
        response.errors = errors;
    }

    return Response.json(response);
}
