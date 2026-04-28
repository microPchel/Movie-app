import { tmdbFetch } from '@/lib/tmdb/client';
import { getHomeRequests } from '@/lib/tmdb/endpoints';
import { mapMovieCard, mapTvCard } from '@/lib/tmdb/mappers';
import type { TmdbMovieListItem, TmdbTvListItem } from '@/lib/tmdb/types';

type TmdbListResponse<T> = {
    results: T[];
};

export async function GET() {
    try {
        const reqs = getHomeRequests();

        const [trending, popularMovies, popularTv, nowPlaying, topRated] =
            await Promise.all([
                tmdbFetch<TmdbListResponse<TmdbMovieListItem | TmdbTvListItem>>(reqs.trending.path, {language: 'ru-Ru'}),
                tmdbFetch<TmdbListResponse<TmdbMovieListItem>>(reqs.popularMovies.path, { language: 'ru-Ru' }),
                tmdbFetch<TmdbListResponse<TmdbTvListItem>>(reqs.popularTv.path, { language: 'ru-Ru' }),
                tmdbFetch<TmdbListResponse<TmdbMovieListItem>>(reqs.nowPlaying.path, { language: 'ru-Ru' }),
                tmdbFetch<TmdbListResponse<TmdbMovieListItem>>(reqs.topRated.path, { language: 'ru-Ru' }),
            ]);

        const mappedTrending = (trending.results || []).map((item) => {
            if ('title' in item) {
                return mapMovieCard(item);
            }
            return mapTvCard(item);
        });

        return Response.json({
            trending: mappedTrending,
            popularMovies: (popularMovies.results || []).map(mapMovieCard),
            popularTv: (popularTv.results || []).map(mapTvCard),
            nowPlaying: (nowPlaying.results || []).map(mapMovieCard),
            topRated: (topRated.results || []).map(mapMovieCard),
        });
    } catch {
        return Response.json(
            { message: 'Failed to load home data' },
            { status: 500 }
        );
    }
}