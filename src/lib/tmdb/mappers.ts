import type {
    TmdbMovieListItem,
    TmdbMovieDetails,
    TmdbTvListItem,
    TmdbPersonListItem,
    MediaCard,
    PersonCard,
    MovieDetailsView,
    PersonDetailsView,
    TmdbPersonDetails,
    MediaCardDiscover,
    TvDetailsView,
    TmdbMovieSimilar,
    MovieSimilar,
    TmdbMovieCredits,
    MovieCastItem,
    MovieCrewItem,
    TmdbMovieVideos,
    MovieVideo,
    TmdbMovieImages,
    MovieImage,
    TmdbMovieRecommendations,
    TmdbMovieSimilarResponse,
    TmdbMovieReviews,
    MovieReview,
    TmdbMovieProviders,
    MovieProviders,
    MovieFullDetails,
    TmdbTvDetails,
    TmdbTvCredits,
    TvCastItem,
    TvCrewItem,
    TmdbTvVideos,
    TvVideo,
    TmdbTvImages,
    TvImage,
    TmdbTvRecommendations,
    TmdbTvSimilar,
    TvSimilar,
    TmdbTvSimilarResponse,
    TmdbTvReviews,
    TvReview,
    TmdbTvProviders,
    TvProviders,
    TmdbTvContentRatings,
    TvContentRating,
    TmdbTvSeasonDetails,
    TvSeasonDetails,
    TvEpisodeItem,
    TvFullDetails,
    TvEpisodePreview,
    TmdbPersonImages,
    PersonImage,
    TmdbPersonCombinedCredits,
    PersonMediaCredit,
    TmdbPersonExternalIds,
    PersonExternalIds,
    PersonFullDetails,
} from './types';

import {
    buildPosterUrl,
    buildBackdropUrl,
    buildProfileUrl,
} from './images';

function getYear(value?: string | null): string | null {
    if (!value) return null;
    return value.slice(0, 4);
}

export function mapMovieCard(raw: TmdbMovieListItem): MediaCard {
    return {
        id: raw.id,
        mediaType: 'movie',
        title: raw.title,
        posterUrl: buildPosterUrl(raw.poster_path),
        overview: raw.overview ?? '',
        year: getYear(raw.release_date),
        rating: raw.vote_average ?? null,
    };
}

export function mapTvCard(raw: TmdbTvListItem): MediaCard {
    return {
        id: raw.id,
        mediaType: 'tv',
        title: raw.name,
        posterUrl: buildPosterUrl(raw.poster_path),
        overview: raw.overview ?? '',
        year: getYear(raw.first_air_date),
        rating: raw.vote_average ?? null,
    };
}

export function mapPersonCard(raw: TmdbPersonListItem): PersonCard {
    return {
        id: raw.id,
        name: raw.name,
        profileUrl: buildProfileUrl(raw.profile_path),
        knownForDepartment: raw.known_for_department ?? '',
    };
}

export function mapMovieDetails(raw: TmdbMovieDetails): MovieDetailsView {
    return {
        id: raw.id,
        title: raw.title,
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        backdropUrl: buildBackdropUrl(raw.backdrop_path),
        year: getYear(raw.release_date),
        rating: raw.vote_average ?? null,
        runtime: raw.runtime ?? null,
        genres: raw.genres?.map((genre) => genre.name) ?? [],
        vote_average: raw.vote_average ?? null,
        vote_count: raw.vote_count ?? null,
        release_date: raw.release_date ?? null,
        tagline: raw.tagline ?? '',
    };
}

export function mapPersonDetails(raw: TmdbPersonDetails): PersonDetailsView {
    return {
        id: raw.id,
        name: raw.name,
        biography: raw.biography ?? '',
        profileUrl: buildProfileUrl(raw.profile_path),
        knownForDepartment: raw.known_for_department ?? '',
        birthday: raw.birthday ?? null,
        deathday: raw.deathday ?? null,
        placeOfBirth: raw.place_of_birth ?? null,
        alsoKnownAs: raw.also_known_as ?? [],
        popularity: raw.popularity ?? null,
        homepage: raw.homepage ?? null,
        imdbId: raw.imdb_id ?? null,
    };
}

function mapPersonCastCredit(raw: TmdbPersonCombinedCredits['cast'][number]): PersonMediaCredit {
    return {
        id: raw.id,
        mediaType: raw.media_type,
        title: raw.title ?? raw.name ?? 'Без названия',
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        backdropUrl: buildBackdropUrl(raw.backdrop_path ?? null),
        year: getYear(raw.release_date ?? raw.first_air_date ?? null),
        roleLabel: raw.character ?? '',
        department: null,
        voteAverage: raw.vote_average ?? null,
        popularity: raw.popularity ?? null,
    };
}

function mapPersonCrewCredit(raw: TmdbPersonCombinedCredits['crew'][number]): PersonMediaCredit {
    return {
        id: raw.id,
        mediaType: raw.media_type,
        title: raw.title ?? raw.name ?? 'Без названия',
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        backdropUrl: buildBackdropUrl(raw.backdrop_path ?? null),
        year: getYear(raw.release_date ?? raw.first_air_date ?? null),
        roleLabel: raw.job ?? '',
        department: raw.department ?? null,
        voteAverage: raw.vote_average ?? null,
        popularity: raw.popularity ?? null,
    };
}

function sortPersonCreditsByPopularity(items: PersonMediaCredit[]): PersonMediaCredit[] {
    return [...items].sort((a, b) => {
        const popularityDiff = (b.popularity ?? 0) - (a.popularity ?? 0);
        if (popularityDiff !== 0) return popularityDiff;
        return (b.voteAverage ?? 0) - (a.voteAverage ?? 0);
    });
}

export function mapPersonImages(raw: TmdbPersonImages): PersonImage[] {
    return raw.profiles.map((image) => ({
        file_path: buildProfileUrl(image.file_path),
        width: image.width,
        height: image.height,
    }));
}

export function mapPersonExternalIds(raw: TmdbPersonExternalIds): PersonExternalIds {
    return {
        imdb_id: raw.imdb_id ?? null,
        wikidata_id: raw.wikidata_id ?? null,
        facebook_id: raw.facebook_id ?? null,
        instagram_id: raw.instagram_id ?? null,
        tiktok_id: raw.tiktok_id ?? null,
        twitter_id: raw.twitter_id ?? null,
        youtube_id: raw.youtube_id ?? null,
    };
}

export function mapPersonCombinedCredits(raw: TmdbPersonCombinedCredits): {
    knownFor: PersonMediaCredit[];
    acting: PersonMediaCredit[];
    crew: PersonMediaCredit[];
} {
    const acting = sortPersonCreditsByPopularity(
        raw.cast
            .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
            .map(mapPersonCastCredit),
    );

    const crew = sortPersonCreditsByPopularity(
        raw.crew
            .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
            .map(mapPersonCrewCredit),
    );

    const knownFor = acting.slice(0, 8);

    return { knownFor, acting, crew };
}

export function mapPersonFullDetails(raw: {
    basicInformation: TmdbPersonDetails;
    images: TmdbPersonImages;
    credits: TmdbPersonCombinedCredits;
    externalIds: TmdbPersonExternalIds;
}): PersonFullDetails {
    const credits = mapPersonCombinedCredits(raw.credits);

    return {
        basicInformation: mapPersonDetails(raw.basicInformation),
        images: mapPersonImages(raw.images),
        knownFor: credits.knownFor,
        acting: credits.acting,
        crew: credits.crew,
        externalIds: mapPersonExternalIds(raw.externalIds),
    };
}

function mapTvNetwork(raw: NonNullable<TmdbTvDetails['networks']>[number]) {
    return {
        id: raw.id,
        name: raw.name,
        logoUrl: buildProfileUrl(raw.logo_path),
    };
}

function mapTvSeasonSummary(raw: NonNullable<TmdbTvDetails['seasons']>[number]) {
    return {
        id: raw.id,
        name: raw.name,
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        season_number: raw.season_number,
        episode_count: raw.episode_count ?? null,
        air_date: raw.air_date ?? null,
    };
}

function mapTvEpisodePreview(raw?: TmdbTvDetails['last_episode_to_air']): TvEpisodePreview | null {
    if (!raw) {
        return null;
    }

    return {
        id: raw.id,
        name: raw.name,
        overview: raw.overview ?? '',
        stillUrl: buildBackdropUrl(raw.still_path),
        air_date: raw.air_date ?? null,
        episode_number: raw.episode_number,
        season_number: raw.season_number,
        runtime: raw.runtime ?? null,
        vote_average: raw.vote_average ?? null,
    };
}

export function mapTvDetails(raw: TmdbTvDetails): TvDetailsView {
    return {
        id: raw.id,
        title: raw.name,
        name: raw.name,
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        backdropUrl: buildBackdropUrl(raw.backdrop_path),
        year: getYear(raw.first_air_date),
        rating: raw.vote_average ?? null,
        genres: raw.genres?.map((genre) => genre.name) ?? [],
        origin_country: raw.origin_country ?? [],
        vote_average: raw.vote_average ?? null,
        vote_count: raw.vote_count ?? null,
        first_air_date: raw.first_air_date ?? null,
        last_air_date: raw.last_air_date ?? null,
        tagline: raw.tagline ?? '',
        number_of_seasons: raw.number_of_seasons ?? null,
        number_of_episodes: raw.number_of_episodes ?? null,
        episode_run_time: raw.episode_run_time?.[0] ?? null,
        status: raw.status ?? '',
        type: raw.type ?? '',
        in_production: raw.in_production ?? false,
        homepage: raw.homepage ?? null,
        networks: raw.networks?.map(mapTvNetwork) ?? [],
        seasons: raw.seasons?.map(mapTvSeasonSummary) ?? [],
        last_episode_to_air: mapTvEpisodePreview(raw.last_episode_to_air),
        next_episode_to_air: mapTvEpisodePreview(raw.next_episode_to_air),
    };
}


export function mapMovieSimilar(raw: TmdbMovieSimilar): MovieSimilar {
    return {
        id: raw.id,
        title: raw.title,
        overview: raw.overview,
        poster_path: buildPosterUrl(raw.poster_path),
        backdrop_path: buildBackdropUrl(raw.backdrop_path),
        vote_average: raw.vote_average,
        vote_count: raw.vote_count,
        release_date: raw.release_date,
    }
}

export function mapMovieCredits(raw: TmdbMovieCredits): {
    cast: MovieCastItem[];
    crew: MovieCrewItem[];
} {
    return {
        cast: raw.cast.map((person) => ({
            id: person.id,
            name: person.name,
            character: person.character ?? '',
            profileUrl: buildProfileUrl(person.profile_path),
        })),
        crew: raw.crew.map((person) => ({
            id: person.id,
            name: person.name,
            job: person.job ?? '',
            department: person.department ?? '',
            profileUrl: buildProfileUrl(person.profile_path),
        })),
    };
}

export function mapMovieVideos(raw: TmdbMovieVideos): MovieVideo[] {
    return raw.results.map((video) => ({
        id: video.id,
        key: video.key,
        name: video.name,
        site: video.site,
        type: video.type,
        official: video.official ?? false,
        published_at: video.published_at ?? null,
    }));
}

export function mapMovieImages(raw: TmdbMovieImages): {
    backdrops: MovieImage[];
    posters: MovieImage[];
    logos: MovieImage[];
} {
    return {
        backdrops: raw.backdrops.map((image) => ({
            file_path: buildBackdropUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
        posters: raw.posters.map((image) => ({
            file_path: buildPosterUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
        logos: raw.logos.map((image) => ({
            file_path: buildPosterUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
    };
}

export function mapMovieRecommendations(raw: TmdbMovieRecommendations): MediaCard[] {
    return raw.results.map(mapMovieCard);
}

export function mapMovieSimilarResponse(raw: TmdbMovieSimilarResponse): MovieSimilar[] {
    return raw.results.map(mapMovieSimilar);
}

export function mapMovieReviews(raw: TmdbMovieReviews): MovieReview[] {
    return raw.results.map((review) => ({
        id: review.id,
        author: review.author,
        content: review.content,
        created_at: review.created_at,
        avatar_path: buildProfileUrl(review.author_details?.avatar_path ?? null),
        rating: review.author_details?.rating ?? null,
    }));
}

export function mapMovieProviders(raw: TmdbMovieProviders, region = 'US'): MovieProviders | null {
    const regionData = raw.results[region];

    if (!regionData) {
        return null;
    }

    return {
        link: regionData.link ?? null,
        flatrate: (regionData.flatrate ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
        rent: (regionData.rent ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
        buy: (regionData.buy ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
    };
}

export function mapMovieFullDetails(
    raw: {
        basicInformation: TmdbMovieDetails;
        cast: TmdbMovieCredits;
        trailer: TmdbMovieVideos;
        images: TmdbMovieImages;
        recommendations: TmdbMovieRecommendations;
        similar: TmdbMovieSimilarResponse;
        reviews: TmdbMovieReviews;
        providers: TmdbMovieProviders;
    },
    region = 'US',
): MovieFullDetails {
    const credits = mapMovieCredits(raw.cast);

    return {
        basicInformation: mapMovieDetails(raw.basicInformation),
        cast: credits.cast,
        crew: credits.crew,
        trailer: mapMovieVideos(raw.trailer),
        images: mapMovieImages(raw.images),
        recommendations: mapMovieRecommendations(raw.recommendations),
        similar: mapMovieSimilarResponse(raw.similar),
        reviews: mapMovieReviews(raw.reviews),
        providers: mapMovieProviders(raw.providers, region),
    };
}


export function mapTvSimilar(raw: TmdbTvSimilar): TvSimilar {
    return {
        id: raw.id,
        name: raw.name,
        overview: raw.overview,
        poster_path: buildPosterUrl(raw.poster_path),
        backdrop_path: buildBackdropUrl(raw.backdrop_path),
        vote_average: raw.vote_average,
        vote_count: raw.vote_count,
        first_air_date: raw.first_air_date,
    };
}

export function mapTvCredits(raw: TmdbTvCredits): {
    cast: TvCastItem[];
    crew: TvCrewItem[];
} {
    return {
        cast: raw.cast.map((person) => ({
            id: person.id,
            name: person.name,
            character: person.character ?? '',
            profileUrl: buildProfileUrl(person.profile_path),
        })),
        crew: raw.crew.map((person) => ({
            id: person.id,
            name: person.name,
            job: person.job ?? '',
            department: person.department ?? '',
            profileUrl: buildProfileUrl(person.profile_path),
        })),
    };
}

export function mapTvVideos(raw: TmdbTvVideos): TvVideo[] {
    return raw.results.map((video) => ({
        id: video.id,
        key: video.key,
        name: video.name,
        site: video.site,
        type: video.type,
        official: video.official ?? false,
        published_at: video.published_at ?? null,
    }));
}

export function mapTvImages(raw: TmdbTvImages): {
    backdrops: TvImage[];
    posters: TvImage[];
    logos: TvImage[];
} {
    return {
        backdrops: raw.backdrops.map((image) => ({
            file_path: buildBackdropUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
        posters: raw.posters.map((image) => ({
            file_path: buildPosterUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
        logos: raw.logos.map((image) => ({
            file_path: buildPosterUrl(image.file_path),
            width: image.width,
            height: image.height,
        })),
    };
}

export function mapTvRecommendations(raw: TmdbTvRecommendations): MediaCard[] {
    return raw.results.map(mapTvCard);
}

export function mapTvSimilarResponse(raw: TmdbTvSimilarResponse): TvSimilar[] {
    return raw.results.map(mapTvSimilar);
}

export function mapTvReviews(raw: TmdbTvReviews): TvReview[] {
    return raw.results.map((review) => ({
        id: review.id,
        author: review.author,
        content: review.content,
        created_at: review.created_at,
        avatar_path: buildProfileUrl(review.author_details?.avatar_path ?? null),
        rating: review.author_details?.rating ?? null,
    }));
}

export function mapTvProviders(raw: TmdbTvProviders, region = 'US'): TvProviders | null {
    const regionData = raw.results[region];

    if (!regionData) {
        return null;
    }

    return {
        link: regionData.link ?? null,
        flatrate: (regionData.flatrate ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
        rent: (regionData.rent ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
        buy: (regionData.buy ?? []).map((provider) => ({
            provider_id: provider.provider_id,
            provider_name: provider.provider_name,
            logo_path: buildProfileUrl(provider.logo_path),
        })),
    };
}

export function mapTvContentRatings(raw: TmdbTvContentRatings): TvContentRating[] {
    return raw.results.map((item) => ({
        country: item.iso_3166_1,
        rating: item.rating,
    }));
}

export function mapTvSeasonDetails(raw: TmdbTvSeasonDetails): TvSeasonDetails {
    return {
        id: raw.id,
        name: raw.name,
        overview: raw.overview ?? '',
        posterUrl: buildPosterUrl(raw.poster_path),
        season_number: raw.season_number,
        air_date: raw.air_date ?? null,
        episodes: raw.episodes.map((episode): TvEpisodeItem => ({
            id: episode.id,
            name: episode.name,
            overview: episode.overview ?? '',
            stillUrl: buildBackdropUrl(episode.still_path),
            air_date: episode.air_date ?? null,
            episode_number: episode.episode_number,
            runtime: episode.runtime ?? null,
            vote_average: episode.vote_average ?? null,
        })),
    };
}

export function mapTvFullDetails(
    raw: {
        basicInformation: TmdbTvDetails;
        cast: TmdbTvCredits;
        trailer: TmdbTvVideos;
        images: TmdbTvImages;
        recommendations: TmdbTvRecommendations;
        similar: TmdbTvSimilarResponse;
        reviews: TmdbTvReviews;
        providers: TmdbTvProviders;
        contentRatings: TmdbTvContentRatings;
        firstSeason?: TmdbTvSeasonDetails | null;
    },
    region = 'US',
): TvFullDetails {
    const credits = mapTvCredits(raw.cast);

    return {
        basicInformation: mapTvDetails(raw.basicInformation),
        cast: credits.cast,
        crew: credits.crew,
        trailer: mapTvVideos(raw.trailer),
        images: mapTvImages(raw.images),
        recommendations: mapTvRecommendations(raw.recommendations),
        similar: mapTvSimilarResponse(raw.similar),
        reviews: mapTvReviews(raw.reviews),
        providers: mapTvProviders(raw.providers, region),
        contentRatings: mapTvContentRatings(raw.contentRatings),
        firstSeason: raw.firstSeason ? mapTvSeasonDetails(raw.firstSeason) : null,
    };
}
