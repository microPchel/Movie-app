import { tmdbFetch } from '@/lib/tmdb/client';
import { getHomeRequests } from '@/lib/tmdb/endpoints';
import { mapMovieCard, mapTvCard } from '@/lib/tmdb/mappers';
import type {
    MediaCard,
    TmdbMovieListItem,
    TmdbTvListItem,
} from '@/lib/tmdb/types';

type TmdbListResponse<T> = {
    results: T[];
};

type ViewMode = 'movies' | 'series';
type SortBy = 'default' | 'rating' | 'year' | 'title';

function applyFilters(items: MediaCard[], searchParams: URLSearchParams) {
    const query = searchParams.get('query')?.trim().toLowerCase() ?? '';
    const minRating = Number(searchParams.get('minRating') ?? '0');
    const year = searchParams.get('year')?.trim() ?? '';
    const sortBy = (searchParams.get('sortBy') ?? 'default') as SortBy;

    let filtered = items.filter((item) => {
        const matchesQuery = query
            ? item.title.toLowerCase().includes(query)
            : true;

        const matchesRating = Number.isFinite(minRating) && minRating > 0
            ? (item.rating ?? 0) >= minRating
            : true;

        const matchesYear = year ? item.year === year : true;

        return matchesQuery && matchesRating && matchesYear;
    });

    if (sortBy === 'rating') {
        filtered = [...filtered].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    if (sortBy === 'year') {
        filtered = [...filtered].sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));
    }

    if (sortBy === 'title') {
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    }

    return filtered;
}

export async function GET(request: Request) {
    try {
        const reqs = getHomeRequests();
        const { searchParams } = new URL(request.url);

        const page = Number(searchParams.get('page') ?? '1');
        const view = (searchParams.get('view') ?? 'movies') as ViewMode;

        if (view === 'movies') {
            const popularMovies = await tmdbFetch<TmdbListResponse<TmdbMovieListItem>>(
                reqs.popularMovies.path,
                { language: 'ru-RU', page }
            );

            const items = applyFilters(
                (popularMovies.results || []).map(mapMovieCard),
                searchParams,
            );

            return Response.json({ items });
        }

        const popularTv = await tmdbFetch<TmdbListResponse<TmdbTvListItem>>(
            reqs.popularTv.path,
            { language: 'ru-RU', page }
        );

        const items = applyFilters(
            (popularTv.results || []).map(mapTvCard),
            searchParams,
        );

        return Response.json({ items });
    } catch {
        return Response.json(
            { message: 'Failed to load discover data' },
            { status: 500 }
        );
    }
}
