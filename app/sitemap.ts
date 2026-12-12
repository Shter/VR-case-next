import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getAllGames } from '@/lib/games/queries';
import { buildGameSlug } from '@/lib/games/links';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const lastModified = new Date('2026-12-08T00:00:00Z');
    const games = await getAllGames();

    return [
        { url: site.url, lastModified, changeFrequency: 'weekly', priority: 1 },
        { url: `${site.url}/alquiler`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${site.url}/vr-buenos-aires`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${site.url}/juegos`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${site.url}/faq`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        ...games.map((game) => ({
            url: `${site.url}/juegos/${buildGameSlug(game)}`,
            lastModified,
            changeFrequency: 'weekly' as const,
            priority: 0.7
        }))
    ];
}
