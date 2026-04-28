export type WatchlistMediaType = 'movie' | 'tv';

export type WatchlistStatus = 'planned' | 'watching' | 'completed' | 'paused';

export type WatchlistItem = {
    id: number;
    mediaType: WatchlistMediaType;
    title: string;
    posterUrl: string | null;
    year: string | null;
    rating: number | null;
    note: string;
    status: WatchlistStatus;
    savedAt: string;
};

export type WatchlistState = {
    items: WatchlistItem[];
    hydrated: boolean;
};

export type WatchlistAction =
    | { type: 'hydrate'; payload: WatchlistItem[] }
    | { type: 'add'; payload: Omit<WatchlistItem, 'note' | 'status' | 'savedAt'> }
    | { type: 'remove'; payload: { id: number; mediaType: WatchlistMediaType } }
    | { type: 'updateNote'; payload: { id: number; mediaType: WatchlistMediaType; note: string } }
    | { type: 'updateStatus'; payload: { id: number; mediaType: WatchlistMediaType; status: WatchlistStatus } };

export const WATCHLIST_STATUSES: Array<{ value: WatchlistStatus; label: string }> = [
    { value: 'planned', label: 'В планах' },
    { value: 'watching', label: 'Смотрю' },
    { value: 'completed', label: 'Просмотрено' },
    { value: 'paused', label: 'На паузе' },
];
