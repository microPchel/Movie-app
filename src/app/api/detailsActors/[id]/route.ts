import { tmdbFetch } from '@/lib/tmdb/client';
import { getDetailsPersonPath } from '@/lib/tmdb/endpoints';
import { mapPersonFullDetails } from '@/lib/tmdb/mappers';
import type {
    TmdbPersonDetails,
    TmdbPersonImages,
    TmdbPersonCombinedCredits,
    TmdbPersonExternalIds,
} from '@/lib/tmdb/types';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const reqs = getDetailsPersonPath(id);

        const [basicInformationRu, basicInformationEn, images, credits, externalIds]
            = await Promise.all([
            tmdbFetch<TmdbPersonDetails>(reqs.basicInformation.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbPersonDetails>(reqs.basicInformation.path, { language: 'en-US' }),
            tmdbFetch<TmdbPersonImages>(reqs.images.path),
            tmdbFetch<TmdbPersonCombinedCredits>(reqs.credits.path, { language: 'ru-RU' }),
            tmdbFetch<TmdbPersonExternalIds>(reqs.externalIds.path),
        ]);

        const basicInformation = basicInformationRu.biography
            ? basicInformationRu
            : {
                ...basicInformationRu,
                biography: basicInformationEn.biography,
                place_of_birth: basicInformationRu.place_of_birth ?? basicInformationEn.place_of_birth,
                also_known_as: basicInformationRu.also_known_as?.length
                    ? basicInformationRu.also_known_as
                    : basicInformationEn.also_known_as,
                homepage: basicInformationRu.homepage ?? basicInformationEn.homepage,
                imdb_id: basicInformationRu.imdb_id ?? basicInformationEn.imdb_id,
            };

        const mapped = mapPersonFullDetails({
            basicInformation,
            images,
            credits,
            externalIds,
        });

        return Response.json(mapped);
    } catch {
        return Response.json(
            { message: 'Failed to load actor details' },
            { status: 500 },
        );
    }
}
