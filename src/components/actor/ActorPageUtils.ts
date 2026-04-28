import type {
    MediaCard as MediaCardItem,
    PersonFullDetails,
    PersonMediaCredit,
} from '@/lib/tmdb/types';

export type ActorExternalLink = {
    title: string;
    href: string;
};

export function mapPersonCreditToMediaCard(item: PersonMediaCredit): MediaCardItem {
    return {
        id: item.id,
        mediaType: item.mediaType,
        title: item.title,
        posterUrl: item.posterUrl,
        overview: item.overview,
        year: item.year,
        rating: item.voteAverage,
    };
}

export function getUniqueCredits(items: PersonMediaCredit[]) {
    const used = new Set<string>();

    return items.filter((item) => {
        const key = `${item.mediaType}-${item.id}`;

        if (used.has(key)) {
            return false;
        }

        used.add(key);
        return true;
    });
}

export function formatPersonDate(value: string | null) {
    if (!value) return '—';

    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(new Date(value));
}

export function getMediaTypeLabel(type: PersonMediaCredit['mediaType']) {
    return type === 'tv' ? 'TV' : 'Movie';
}

export function getKnownForLine(items: PersonMediaCredit[]) {
    const titles = items
        .slice(0, 5)
        .map((item) => item.title)
        .filter(Boolean);

    if (titles.length === 0) {
        return 'Заметные работы пока не найдены.';
    }

    return `Известен по: ${titles.join(', ')}`;
}

export function getExternalLinks(person: PersonFullDetails): ActorExternalLink[] {
    const { basicInformation, externalIds } = person;

    return [
        basicInformation.homepage
            ? { title: 'Homepage', href: basicInformation.homepage }
            : null,
        externalIds.imdb_id || basicInformation.imdbId
            ? { title: 'IMDb', href: `https://www.imdb.com/name/${externalIds.imdb_id ?? basicInformation.imdbId}` }
            : null,
        externalIds.instagram_id
            ? { title: 'Instagram', href: `https://www.instagram.com/${externalIds.instagram_id}` }
            : null,
        externalIds.twitter_id
            ? { title: 'X / Twitter', href: `https://x.com/${externalIds.twitter_id}` }
            : null,
        externalIds.tiktok_id
            ? { title: 'TikTok', href: `https://www.tiktok.com/@${externalIds.tiktok_id}` }
            : null,
        externalIds.youtube_id
            ? { title: 'YouTube', href: `https://www.youtube.com/${externalIds.youtube_id}` }
            : null,
    ].filter((item): item is ActorExternalLink => Boolean(item));
}
