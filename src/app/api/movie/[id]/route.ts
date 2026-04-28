import { tmdbFetch } from '@/lib/tmdb/client';
import { getMovieDetailsPath } from '@/lib/tmdb/endpoints';
import { mapMovieDetails } from '@/lib/tmdb/mappers';
import type { TmdbMovieDetails } from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const data = await tmdbFetch<TmdbMovieDetails>(getMovieDetailsPath(id), {
            append_to_response: 'videos,images,recommendations,credits',
            language: 'ru-RU',
        });

        const mapped = mapMovieDetails(data);

        return Response.json(mapped);
    } catch {
        return Response.json(
            { message: 'Failed to load movie details' },
            { status: 500 }
        );
    }
}