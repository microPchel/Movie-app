import { tmdbFetch } from '@/lib/tmdb/client';
import { getDetailsTvPath } from '@/lib/tmdb/endpoints';
import { mapTvFullDetails } from '@/lib/tmdb/mappers';
import type {
    TmdbTvDetails,
    TmdbTvCredits,
    TmdbTvVideos,
    TmdbTvImages,
    TmdbTvRecommendations,
    TmdbTvSimilarResponse,
    TmdbTvReviews,
    TmdbTvProviders,
    TmdbTvContentRatings,
    TmdbTvSeasonDetails,
} from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    try {
        const { id } = await params;
        const reqs = getDetailsTvPath(id);

        const basicInformation = await tmdbFetch<TmdbTvDetails>(
            reqs.basicInformation.path,
            { language: 'ru-RU' },
        );

        const firstSeasonNumber = getFirstSeasonNumber(basicInformation);

        const [
            cast,
            trailer,
            images,
            recommendations,
            similar,
            reviews,
            providers,
            contentRatings,
            firstSeason,
        ] = await Promise.all([
            tmdbFetch<TmdbTvCredits>(reqs.cast.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvVideos>(reqs.trailer.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvImages>(reqs.images.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvRecommendations>(reqs.recommendations.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvSimilarResponse>(reqs.similar.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvReviews>(reqs.reviews.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvProviders>(reqs.providers.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbTvContentRatings>(reqs.contentRatings.path, { language: 'ru-RU' }),
            firstSeasonNumber === null
                ? Promise.resolve(null)
                : tmdbFetch<TmdbTvSeasonDetails>(
                    `/tv/${id}/season/${firstSeasonNumber}`,
                    { language: 'ru-RU' },
                ).catch(() => null),
        ]);

        const mapped = mapTvFullDetails({
            basicInformation,
            cast,
            trailer,
            images,
            recommendations,
            similar,
            reviews,
            providers,
            contentRatings,
            firstSeason,
        }, 'RU');

        return Response.json(mapped);
    }
    catch (error) {
        console.error('detailsTvShow failed', error);
        return Response.json({ message: 'Failed to load tv show details' }, { status: 500 });
    }
}

function getFirstSeasonNumber(tvShow: TmdbTvDetails) {
    const seasons = tvShow.seasons ?? [];
    const firstRegularSeason = seasons.find((season) => season.season_number > 0 && season.episode_count !== 0);

    if (firstRegularSeason) {
        return firstRegularSeason.season_number;
    }

    const firstAnySeason = seasons.find((season) => season.episode_count !== 0);
    return firstAnySeason?.season_number ?? null;
}
