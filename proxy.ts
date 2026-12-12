import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { buildGameSlug } from '@/lib/games/links';

type GameSlugRecord = {
    id: number | string;
    name: string | null;
};

export async function proxy(request: NextRequest) {
    const match = request.nextUrl.pathname.match(/^\/juegos\/(\d+)\/?$/);
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!match || !supabaseUrl || !supabaseAnonKey) {
        return NextResponse.next();
    }

    try {
        const endpoint = new URL('/rest/v1/games', supabaseUrl);
        endpoint.searchParams.set('id', `eq.${match[1]}`);
        endpoint.searchParams.set('select', 'id,name');

        const response = await fetch(endpoint, {
            cache: 'no-store',
            headers: {
                apikey: supabaseAnonKey,
                Authorization: `Bearer ${supabaseAnonKey}`
            }
        });

        if (!response.ok) {
            return NextResponse.next();
        }

        const records = await response.json() as GameSlugRecord[];
        const game = records[0];

        if (!game) {
            return NextResponse.next();
        }

        const destination = request.nextUrl.clone();
        destination.pathname = `/juegos/${encodeURIComponent(buildGameSlug(game))}`;
        return NextResponse.redirect(destination, 301);
    } catch {
        return NextResponse.next();
    }
}

export const config = {
    matcher: '/juegos/:id'
};
