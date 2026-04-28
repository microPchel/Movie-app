import { tmdbFetch } from '@/lib/tmdb/client';
import { mapMovieCard, mapTvCard } from '@/lib/tmdb/mappers';
import type {
    MediaCard,
    TmdbMovieListItem,
    TmdbTvListItem,
} from '@/lib/tmdb/types';

type SearchMediaType = 'movie' | 'tv';

type TmdbSearchResponse<T> = {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
};

function getSearchPath(mediaType: SearchMediaType) {
    return mediaType === 'tv' ? '/search/tv' : '/search/movie';
}

function isSearchMediaType(value: string | null): value is SearchMediaType {
    return value === 'movie' || value === 'tv';
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('query')?.trim() ?? '';
        const mediaTypeParam = searchParams.get('mediaType');
        const mediaType: SearchMediaType = isSearchMediaType(mediaTypeParam)
            ? mediaTypeParam
            : 'movie';
        const page = Number(searchParams.get('page') ?? '1');

        if (!query) {
            return Response.json({
                items: [] as MediaCard[],
                page: 1,
                totalPages: 0,
                totalResults: 0,
            });
        }

        const normalizedPage = Number.isFinite(page) && page > 0 ? page : 1;

        if (mediaType === 'tv') {
            const data = await tmdbFetch<TmdbSearchResponse<TmdbTvListItem>>(
                getSearchPath(mediaType),
                {
                    query,
                    page: normalizedPage,
                    language: 'ru-RU',
                    include_adult: false,
                },
            );

            return Response.json({
                items: (data.results || []).map(mapTvCard),
                page: data.page,
                totalPages: data.total_pages,
                totalResults: data.total_results,
            });
        }

        const data = await tmdbFetch<TmdbSearchResponse<TmdbMovieListItem>>(
            getSearchPath(mediaType),
            {
                query,
                page: normalizedPage,
                language: 'ru-RU',
                include_adult: false,
            },
        );

        return Response.json({
            items: (data.results || []).map(mapMovieCard),
            page: data.page,
            totalPages: data.total_pages,
            totalResults: data.total_results,
        });
    } catch {
        return Response.json(
            { message: 'Failed to search media' },
            { status: 500 },
        );
    }
}
