import { tmdbFetch } from '@/lib/tmdb/client';
import { getTvDetailsPath } from '@/lib/tmdb/endpoints';
import { mapTvShowDetails } from '@/lib/tmdb/mappers';
import type { TmdbTvListItem } from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const data = await tmdbFetch<TmdbTvListItem>(getTvDetailsPath(id), {
            append_to_response: 'videos,images,recommendations,credits',
            language: 'ru-RU',
        });

        const mapped = mapTvShowDetails(data);
        return Response.json(mapped);
    } catch {
        return Response.json(
            { message: 'Failed to load Tv show details' },
            { status: 500 }
        );
    }
}
