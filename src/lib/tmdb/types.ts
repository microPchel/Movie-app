export type TmdbMovieListItem = {
    id: number;
    title: string;
    poster_path: string | null;
    overview?: string;
    release_date?: string;
    vote_average?: number;
};

export type TmdbMovieDetails = {
    posterUrl: string | null;
    id: number;
    title: string;
    overview?: string;
    tagline?: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date?: string;
    vote_average?: number;
    vote_count?: number;
    runtime?: number;
    genres?: Array<{ id: number; name: string }>;
};

export type TmdbMovieCredits = {
    id: number;
    cast: TmdbMovieCastItem[];
    crew: TmdbMovieCrewItem[];
};

export type TmdbMovieCastItem = {
    id: number;
    name: string;
    character?: string;
    profile_path: string | null;
};

export type TmdbMovieCrewItem = {
    id: number;
    name: string;
    job?: string;
    department?: string;
    profile_path: string | null;
};

export type MovieCastItem = {
    id: number;
    name: string;
    character: string;
    profileUrl: string | null;
};

export type MovieCrewItem = {
    id: number;
    name: string;
    job: string;
    department: string;
    profileUrl: string | null;
};

export type TmdbMovieVideos = {
    id: number;
    results: TmdbMovieVideoItem[];
};

export type TmdbMovieVideoItem = {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official?: boolean;
    published_at?: string;
};

export type MovieVideo = {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
    published_at: string | null;
};

export type TmdbMovieImages = {
    id: number;
    backdrops: TmdbMovieImageItem[];
    posters: TmdbMovieImageItem[];
    logos: TmdbMovieImageItem[];
};

export type TmdbMovieImageItem = {
    file_path: string;
    width: number;
    height: number;
};

export type MovieImage = {
    file_path: string | null;
    width: number;
    height: number;
};

export type TmdbMovieRecommendations = {
    page: number;
    results: TmdbMovieListItem[];
    total_pages: number;
    total_results: number;
};

export type TmdbMovieSimilar = {
    backdrop_path: string;
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    title: string;
    vote_average: number;
    vote_count: number;
}

export type TmdbMovieSimilarResponse = {
    page: number;
    results: TmdbMovieSimilar[];
    total_pages: number;
    total_results: number;
};

export type MovieSimilar = {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    release_date: string;
}

export type TmdbMovieReviews = {
    id: number;
    page: number;
    results: TmdbMovieReviewItem[];
    total_pages: number;
    total_results: number;
};

export type TmdbMovieReviewItem = {
    id: string;
    author: string;
    content: string;
    created_at: string;
    author_details?: {
        avatar_path?: string | null;
        rating?: number | null;
    };
};

export type MovieReview = {
    id: string;
    author: string;
    content: string;
    created_at: string;
    avatar_path: string | null;
    rating: number | null;
};

export type TmdbMovieProviders = {
    id: number;
    results: Record<string, TmdbMovieProviderRegion>;
};

export type TmdbMovieProviderRegion = {
    link?: string;
    flatrate?: TmdbMovieProviderItem[];
    rent?: TmdbMovieProviderItem[];
    buy?: TmdbMovieProviderItem[];
};

export type TmdbMovieProviderItem = {
    provider_id: number;
    provider_name: string;
    logo_path: string | null;
};

export type MovieProviderItem = {
    provider_id: number;
    provider_name: string;
    logo_path: string | null;
};

export type MovieProviders = {
    link: string | null;
    flatrate: MovieProviderItem[];
    rent: MovieProviderItem[];
    buy: MovieProviderItem[];
};

export type MovieFullDetails = {
    basicInformation: MovieDetailsView;
    cast: MovieCastItem[];
    crew: MovieCrewItem[];
    trailer: MovieVideo[];
    images: {
        backdrops: MovieImage[];
        posters: MovieImage[];
        logos: MovieImage[];
    };
    recommendations: MediaCard[];
    similar: MovieSimilar[];
    reviews: MovieReview[];
    providers: MovieProviders | null;
};

export type TmdbPersonDetails = {
    id: number;
    name: string;
    biography?: string;
    profile_path: string | null;
    known_for_department?: string;
    birthday?: string;
    deathday?: string | null;
    place_of_birth?: string;
    also_known_as?: string[];
    popularity?: number;
    homepage?: string | null;
    imdb_id?: string | null;
};

export type TmdbPersonImages = {
    id: number;
    profiles: TmdbPersonImageItem[];
};

export type TmdbPersonImageItem = {
    file_path: string;
    width: number;
    height: number;
};

export type PersonImage = {
    file_path: string | null;
    width: number;
    height: number;
};

export type TmdbPersonExternalIds = {
    id: number;
    imdb_id?: string | null;
    wikidata_id?: string | null;
    facebook_id?: string | null;
    instagram_id?: string | null;
    tiktok_id?: string | null;
    twitter_id?: string | null;
    youtube_id?: string | null;
};

export type PersonExternalIds = {
    imdb_id: string | null;
    wikidata_id: string | null;
    facebook_id: string | null;
    instagram_id: string | null;
    tiktok_id: string | null;
    twitter_id: string | null;
    youtube_id: string | null;
};

export type TmdbPersonCombinedCredits = {
    id: number;
    cast: TmdbPersonCastCreditItem[];
    crew: TmdbPersonCrewCreditItem[];
};

export type TmdbPersonCastCreditItem = {
    id: number;
    media_type: 'movie' | 'tv';
    title?: string;
    name?: string;
    overview?: string;
    poster_path: string | null;
    backdrop_path?: string | null;
    release_date?: string;
    first_air_date?: string;
    character?: string;
    vote_average?: number;
    popularity?: number;
};

export type TmdbPersonCrewCreditItem = {
    id: number;
    media_type: 'movie' | 'tv';
    title?: string;
    name?: string;
    overview?: string;
    poster_path: string | null;
    backdrop_path?: string | null;
    release_date?: string;
    first_air_date?: string;
    job?: string;
    department?: string;
    vote_average?: number;
    popularity?: number;
};

export type PersonMediaCredit = {
    id: number;
    mediaType: 'movie' | 'tv';
    title: string;
    overview: string;
    posterUrl: string | null;
    backdropUrl: string | null;
    year: string | null;
    roleLabel: string;
    department: string | null;
    voteAverage: number | null;
    popularity: number | null;
};


export type TmdbTvListItem = {
    id: number;
    name: string;
    poster_path: string | null;
    overview?: string;
    first_air_date?: string;
    vote_average?: number;
};

export type TmdbTvEpisodePreview = {
    id: number;
    name: string;
    overview?: string;
    still_path: string | null;
    air_date?: string;
    episode_number: number;
    season_number: number;
    runtime?: number;
    vote_average?: number;
};

export type TmdbTvDetails = {
    id: number;
    name: string;
    overview?: string;
    tagline?: string;
    poster_path: string | null;
    backdrop_path: string | null;
    first_air_date?: string;
    last_air_date?: string;
    vote_average?: number;
    vote_count?: number;
    genres?: Array<{ id: number; name: string }>;
    number_of_seasons?: number;
    number_of_episodes?: number;
    episode_run_time?: number[];
    origin_country?: string[];
    status?: string;
    type?: string;
    in_production?: boolean;
    homepage?: string;
    networks?: Array<{ id: number; name: string; logo_path: string | null }>;
    seasons?: TmdbTvSeasonSummary[];
    last_episode_to_air?: TmdbTvEpisodePreview | null;
    next_episode_to_air?: TmdbTvEpisodePreview | null;
};

export type TmdbTvSeasonSummary = {
    id: number;
    name: string;
    overview?: string;
    poster_path: string | null;
    season_number: number;
    episode_count?: number;
    air_date?: string;
};

export type TvNetwork = {
    id: number;
    name: string;
    logoUrl: string | null;
};

export type TvSeasonSummaryView = {
    id: number;
    name: string;
    overview: string;
    posterUrl: string | null;
    season_number: number;
    episode_count: number | null;
    air_date: string | null;
};

export type TvEpisodePreview = {
    id: number;
    name: string;
    overview: string;
    stillUrl: string | null;
    air_date: string | null;
    episode_number: number;
    season_number: number;
    runtime: number | null;
    vote_average: number | null;
};

export type TmdbTvCredits = {
    id: number;
    cast: TmdbTvCastItem[];
    crew: TmdbTvCrewItem[];
};

export type TmdbTvCastItem = {
    id: number;
    name: string;
    character?: string;
    profile_path: string | null;
};

export type TmdbTvCrewItem = {
    id: number;
    name: string;
    job?: string;
    department?: string;
    profile_path: string | null;
};

export type TvCastItem = {
    id: number;
    name: string;
    character: string;
    profileUrl: string | null;
};

export type TvCrewItem = {
    id: number;
    name: string;
    job: string;
    department: string;
    profileUrl: string | null;
};

export type TmdbTvVideos = {
    id: number;
    results: TmdbTvVideoItem[];
};

export type TmdbTvVideoItem = {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official?: boolean;
    published_at?: string;
};

export type TvVideo = {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
    published_at: string | null;
};

export type TmdbTvImages = {
    id: number;
    backdrops: TmdbTvImageItem[];
    posters: TmdbTvImageItem[];
    logos: TmdbTvImageItem[];
};

export type TmdbTvImageItem = {
    file_path: string;
    width: number;
    height: number;
};

export type TvImage = {
    file_path: string | null;
    width: number;
    height: number;
};

export type TmdbTvRecommendations = {
    page: number;
    results: TmdbTvListItem[];
    total_pages: number;
    total_results: number;
};

export type TmdbTvSimilar = {
    backdrop_path: string | null;
    id: number;
    original_language: string;
    original_name: string;
    overview: string;
    popularity: number;
    poster_path: string | null;
    first_air_date: string;
    name: string;
    vote_average: number;
    vote_count: number;
};

export type TmdbTvSimilarResponse = {
    page: number;
    results: TmdbTvSimilar[];
    total_pages: number;
    total_results: number;
};

export type TvSimilar = {
    id: number;
    name: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    first_air_date: string;
};

export type TmdbTvReviews = {
    id: number;
    page: number;
    results: TmdbTvReviewItem[];
    total_pages: number;
    total_results: number;
};

export type TmdbTvReviewItem = {
    id: string;
    author: string;
    content: string;
    created_at: string;
    author_details?: {
        avatar_path?: string | null;
        rating?: number | null;
    };
};

export type TvReview = {
    id: string;
    author: string;
    content: string;
    created_at: string;
    avatar_path: string | null;
    rating: number | null;
};

export type TmdbTvProviders = {
    id: number;
    results: Record<string, TmdbTvProviderRegion>;
};

export type TmdbTvProviderRegion = {
    link?: string;
    flatrate?: TmdbTvProviderItem[];
    rent?: TmdbTvProviderItem[];
    buy?: TmdbTvProviderItem[];
};

export type TmdbTvProviderItem = {
    provider_id: number;
    provider_name: string;
    logo_path: string | null;
};

export type TvProviderItem = {
    provider_id: number;
    provider_name: string;
    logo_path: string | null;
};

export type TvProviders = {
    link: string | null;
    flatrate: TvProviderItem[];
    rent: TvProviderItem[];
    buy: TvProviderItem[];
};

export type TmdbTvContentRatings = {
    results: TmdbTvContentRatingItem[];
};

export type TmdbTvContentRatingItem = {
    iso_3166_1: string;
    rating: string;
};

export type TvContentRating = {
    country: string;
    rating: string;
};

export type TmdbTvSeasonDetails = {
    id: number;
    name: string;
    overview?: string;
    poster_path: string | null;
    season_number: number;
    air_date?: string;
    episodes: TmdbTvEpisodeItem[];
};

export type TmdbTvEpisodeItem = {
    id: number;
    name: string;
    overview?: string;
    still_path: string | null;
    air_date?: string;
    episode_number: number;
    runtime?: number;
    vote_average?: number;
};

export type TvEpisodeItem = {
    id: number;
    name: string;
    overview: string;
    stillUrl: string | null;
    air_date: string | null;
    episode_number: number;
    runtime: number | null;
    vote_average: number | null;
};

export type TvSeasonDetails = {
    id: number;
    name: string;
    overview: string;
    posterUrl: string | null;
    season_number: number;
    air_date: string | null;
    episodes: TvEpisodeItem[];
};

export type TmdbPersonListItem = {
    id: number;
    name: string;
    profile_path: string | null;
    known_for_department?: string;
};

export type MediaCard = {
    id: number;
    mediaType: 'movie' | 'tv';
    title: string;
    posterUrl: string | null;
    overview: string;
    year: string | null;
    rating: number | null;
};

export type PersonCard = {
    id: number;
    name: string;
    profileUrl: string | null;
    knownForDepartment: string;
};

export type MovieDetailsView = {
    id: number;
    title: string;
    overview: string;
    posterUrl: string | null;
    backdropUrl: string | null;
    year: string | null;
    rating: number | null;
    runtime: number | null;
    genres: string[];
    vote_average: number | null;
    vote_count: number | null;
    release_date: string | null;
    tagline: string;
};

export type MediaCardDiscover = {
    id: number;
    title: string;
    overview: string;
    posterUrl: string | null;
    backdropUrl: string | null;
    year: string | null;
    rating: number | null;
    runtime: number | null;
    genres: string[];
    vote_average: number | null;
    vote_count: number | null;
    release_date: string | null;
};

export type TvDetailsView = {
    id: number;
    title: string;
    name: string;
    overview: string;
    posterUrl: string | null;
    backdropUrl: string | null;
    year: string | null;
    rating: number | null;
    genres: string[];
    origin_country: string[];
    vote_average: number | null;
    vote_count: number | null;
    first_air_date: string | null;
    last_air_date: string | null;
    tagline: string;
    number_of_seasons: number | null;
    number_of_episodes: number | null;
    episode_run_time: number | null;
    status: string;
    type: string;
    in_production: boolean;
    homepage: string | null;
    networks: TvNetwork[];
    seasons: TvSeasonSummaryView[];
    last_episode_to_air: TvEpisodePreview | null;
    next_episode_to_air: TvEpisodePreview | null;
};

export type TvFullDetails = {
    basicInformation: TvDetailsView;
    cast: TvCastItem[];
    crew: TvCrewItem[];
    trailer: TvVideo[];
    images: {
        backdrops: TvImage[];
        posters: TvImage[];
        logos: TvImage[];
    };
    recommendations: MediaCard[];
    similar: TvSimilar[];
    reviews: TvReview[];
    providers: TvProviders | null;
    contentRatings: TvContentRating[];
    firstSeason: TvSeasonDetails | null;
};

export type PersonDetailsView = {
    id: number;
    name: string;
    biography: string;
    profileUrl: string | null;
    knownForDepartment: string;
    birthday: string | null;
    deathday: string | null;
    placeOfBirth: string | null;
    alsoKnownAs: string[];
    popularity: number | null;
    homepage: string | null;
    imdbId: string | null;
};

export type PersonFullDetails = {
    basicInformation: PersonDetailsView;
    images: PersonImage[];
    knownFor: PersonMediaCredit[];
    acting: PersonMediaCredit[];
    crew: PersonMediaCredit[];
    externalIds: PersonExternalIds;
};
