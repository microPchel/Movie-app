import type {
    MediaCard,
    TvContentRating,
    TvFullDetails,
    TvProviders,
    TvSimilar,
    TvVideo,
} from '@/lib/tmdb/types';

export function formatDate(value: string | null) {
    if (!value) return '—';

    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(new Date(value));
}

export function formatRuntime(value: number | null) {
    if (!value) return '—';
    return `${value} мин`;
}

export function formatRating(value: number | null) {
    if (value === null) return '—';
    return value.toFixed(1);
}

export function getStatusLabel(status: string) {
    if (!status) {
        return '—';
    }

    const map: Record<string, string> = {
        Returning: 'Продолжается',
        'Returning Series': 'Продолжается',
        Planned: 'Запланирован',
        'In Production': 'В производстве',
        Ended: 'Завершён',
        Canceled: 'Отменён',
        Cancelled: 'Отменён',
        Pilot: 'Пилот',
    };

    return map[status] ?? status;
}

export function getContentRatingLabel(ratings: TvContentRating[]) {
    const preferred =
        ratings.find((item) => item.country === 'RU') ??
        ratings.find((item) => item.country === 'US') ??
        ratings.find((item) => item.rating);

    if (!preferred?.rating) {
        return '—';
    }

    return `${preferred.rating} (${preferred.country})`;
}

export function getMainTrailer(videos: TvVideo[]) {
    return (
        videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ??
        videos.find((video) => video.site === 'YouTube' && video.type === 'Teaser') ??
        videos.find((video) => video.site === 'YouTube') ??
        null
    );
}

export function mapTvSimilarToMediaCard(item: TvSimilar): MediaCard {
    return {
        id: item.id,
        mediaType: 'tv',
        title: item.name,
        posterUrl: item.poster_path,
        overview: item.overview,
        year: item.first_air_date ? item.first_air_date.slice(0, 4) : null,
        rating: item.vote_average ?? null,
    };
}

export function getProviderItems(providers: TvProviders | null) {
    if (!providers) {
        return [];
    }

    return [
        ...providers.flatrate,
        ...providers.rent,
        ...providers.buy,
    ].filter((provider, index, items) => (
        items.findIndex((item) => item.provider_id === provider.provider_id) === index
    ));
}

export function getTotalWatchTimeLabel(tvShow: TvFullDetails) {
    const runtime = tvShow.basicInformation.episode_run_time;
    const episodes = tvShow.basicInformation.number_of_episodes;

    if (!runtime || !episodes) {
        return '—';
    }

    const minutes = runtime * episodes;
    const hours = Math.round(minutes / 60);

    return `≈ ${hours} ч`;
}
