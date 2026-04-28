import { tmdbFetch } from '@/lib/tmdb/client';
import { mapTvSeasonDetails } from '@/lib/tmdb/mappers';
import type { TmdbTvSeasonDetails } from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string; seasonNumber: string }> },
) {
    try {
        const { id, seasonNumber } = await params;

        const season = await tmdbFetch<TmdbTvSeasonDetails>(
            `/tv/${id}/season/${seasonNumber}`,
            { language: 'ru-RU' },
        );

        return Response.json(mapTvSeasonDetails(season));
    }
    catch (error) {
        console.error('detailsTvShow season failed', error);
        return Response.json({ message: 'Failed to load tv season details' }, { status: 500 });
    }
}
