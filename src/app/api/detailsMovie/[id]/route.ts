import { tmdbFetch } from '@/lib/tmdb/client';
import { getDetailsMoviePath } from '@/lib/tmdb/endpoints';
import { mapMovieFullDetails } from '@/lib/tmdb/mappers';
import type {
    TmdbMovieDetails,
    TmdbMovieCredits,
    TmdbMovieVideos,
    TmdbMovieImages,
    TmdbMovieRecommendations,
    TmdbMovieSimilarResponse,
    TmdbMovieReviews,
    TmdbMovieProviders,
} from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const reqs = getDetailsMoviePath(id);

        const [basicInformation, cast, trailerRu, trailerEn, images, recommendations, similar, reviewsRu, reviewsEn, providers,]
            = await Promise.all([
            tmdbFetch<TmdbMovieDetails>(reqs.basicInformation.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieCredits>(reqs.cast.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieVideos>(reqs.trailer.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieVideos>(reqs.trailer.path, { language: 'en-US' }),
            tmdbFetch<TmdbMovieImages>(reqs.images.path, { language: 'en-US' }),
            tmdbFetch<TmdbMovieRecommendations>(reqs.recommendations.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieSimilarResponse>(reqs.similar.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieReviews>(reqs.reviews.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbMovieReviews>(reqs.reviews.path, { language: 'en-US' }),
            tmdbFetch<TmdbMovieProviders>(reqs.providers.path, { language: 'ru-RU' }),
        ]);

        const trailer = trailerRu.results.length > 0 ? trailerRu : trailerEn;
        const reviews = reviewsRu.results.length > 0 ? reviewsRu : reviewsEn;

        const mapped = mapMovieFullDetails({
            basicInformation,
            cast,
            trailer,
            images,
            recommendations,
            similar,
            reviews,
            providers,
        });

        return Response.json(mapped);
    } catch {
        return Response.json(
            { message: 'Failed to load' },
            { status: 500 },
        );
    }
}
