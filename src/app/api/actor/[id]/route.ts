import { tmdbFetch } from '@/lib/tmdb/client';
import { getPersonDetailsPath } from '@/lib/tmdb/endpoints';
import { mapPersonDetails } from '@/lib/tmdb/mappers';
import type { TmdbPersonDetails } from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const data = await tmdbFetch<TmdbPersonDetails>(getPersonDetailsPath(id), {
            language: 'ru-RU',
        });

        const mapped = mapPersonDetails(data);

        return Response.json(mapped);
    } catch {
        return Response.json(
            { message: 'Failed to load actor details' },
            { status: 500 }
        );
    }
}