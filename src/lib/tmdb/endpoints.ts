export function getHomeRequests() {
    return {
        trending: { path: '/trending/all/day' },
        popularMovies: { path: '/movie/popular' },
        popularTv: { path: '/tv/popular' },
        nowPlaying: { path: '/movie/now_playing' },
        topRated: { path: '/movie/top_rated' },
    };
}

export function getDiscoverPath(type: 'movie' | 'tv') {
    return type === 'tv' ? '/discover/tv' : '/discover/movie';
}

export function getRatedMovies() {
    return {
        topRated: { path: '/movie/top_rated' }
    }
}

export function getMovieDetailsPath(id: string) {
    return `/movie/${id}`;
}

export function getTvDetailsPath(id: string) {
    return `/tv/${id}`;
}

export function getPersonDetailsPath(id: string) {
    return `/person/${id}`;
}


// Для сайта о кино

export function getDetailsMoviePath(id: string) {
    return {
        basicInformation: { path: `/movie/${id}` },
        cast: { path: `/movie/${id}/credits` },
        trailer: { path: `/movie/${id}/videos` },
        images: { path: `/movie/${id}/images` },
        recommendations: { path: `/movie/${id}/recommendations` },
        similar: { path: `/movie/${id}/similar` },
        reviews: { path: `/movie/${id}/reviews` },
        providers: { path: `/movie/${id}/watch/providers` },
    };
}

export function getDetailsTvPath(id: string) {
    return {
        basicInformation: { path: `/tv/${id}` },
        cast: { path: `/tv/${id}/credits` },
        trailer: { path: `/tv/${id}/videos` },
        images: { path: `/tv/${id}/images` },
        recommendations: { path: `/tv/${id}/recommendations` },
        similar: { path: `/tv/${id}/similar` },
        reviews: { path: `/tv/${id}/reviews` },
        providers: { path: `/tv/${id}/watch/providers` },
        contentRatings: { path: `/tv/${id}/content_ratings` },
    };
}

export function getTvSeasonDetailsPath(id: string, seasonNumber: number) {
    return `/tv/${id}/season/${seasonNumber}`;
}


export function getDetailsPersonPath(id: string) {
    return {
        basicInformation: { path: `/person/${id}` },
        images: { path: `/person/${id}/images` },
        credits: { path: `/person/${id}/combined_credits` },
        externalIds: { path: `/person/${id}/external_ids` },
    };
}
