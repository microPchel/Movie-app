import type { NextRequest } from 'next/server';
import { tmdbFetch } from '@/lib/tmdb/client';
import { mapMovieCard } from '@/lib/tmdb/mappers';
import type { TmdbMovieListItem } from '@/lib/tmdb/types';

type TmdbListResponse<T> = {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
};

function shuffleArray<T>(items: T[]): T[] {
    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const count = Number(searchParams.get('count') || 12);

        const randomPage = Math.floor(Math.random() * 20) + 1;

        const data = await tmdbFetch<TmdbListResponse<TmdbMovieListItem>>(
            '/discover/movie',
            {
                language: 'ru-RU',
                sort_by: 'popularity.desc',
                vote_count_gte: 300,
                page: randomPage,
            }
        );

        const mapped = (data.results || []).map(mapMovieCard);
        const shuffled = shuffleArray(mapped);
        const result = shuffled.slice(0, count);

        return Response.json({
            items: result,
            page: randomPage,
        });
    } catch {
        return Response.json(
            { message: 'Failed to load random movies' },
            { status: 500 }
        );
    }
}