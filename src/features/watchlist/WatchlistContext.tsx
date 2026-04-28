'use client';

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useReducer,
    type ReactNode,
} from 'react';

import {
    initialWatchlistState,
    watchlistReducer,
} from './watchlistReducer';
import type {
    WatchlistItem,
    WatchlistMediaType,
    WatchlistState,
    WatchlistStatus,
} from './watchlistTypes';

const STORAGE_KEY = 'cinescope-watchlist';

type WatchlistContextValue = {
    state: WatchlistState;
    items: WatchlistItem[];
    addToWatchlist: (item: Omit<WatchlistItem, 'note' | 'status' | 'savedAt'>) => void;
    removeFromWatchlist: (id: number, mediaType: WatchlistMediaType) => void;
    setWatchlistNote: (id: number, mediaType: WatchlistMediaType, note: string) => void;
    setWatchlistStatus: (id: number, mediaType: WatchlistMediaType, status: WatchlistStatus) => void;
    isSaved: (id: number, mediaType: WatchlistMediaType) => boolean;
    getItem: (id: number, mediaType: WatchlistMediaType) => WatchlistItem | undefined;
};

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

export function WatchlistProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(watchlistReducer, initialWatchlistState);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            const items = raw ? parseWatchlistItems(JSON.parse(raw)) : [];

            dispatch({ type: 'hydrate', payload: items });
        } catch {
            dispatch({ type: 'hydrate', payload: [] });
        }
    }, []);

    useEffect(() => {
        if (!state.hydrated) {
            return;
        }

        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    }, [state.hydrated, state.items]);

    const value = useMemo<WatchlistContextValue>(() => ({
        state,
        items: state.items,
        addToWatchlist: (item) => dispatch({ type: 'add', payload: item }),
        removeFromWatchlist: (id, mediaType) => dispatch({
            type: 'remove',
            payload: { id, mediaType },
        }),
        setWatchlistNote: (id, mediaType, note) => dispatch({
            type: 'updateNote',
            payload: { id, mediaType, note },
        }),
        setWatchlistStatus: (id, mediaType, status) => dispatch({
            type: 'updateStatus',
            payload: { id, mediaType, status },
        }),
        isSaved: (id, mediaType) => state.items.some((item) => (
            item.id === id && item.mediaType === mediaType
        )),
        getItem: (id, mediaType) => state.items.find((item) => (
            item.id === id && item.mediaType === mediaType
        )),
    }), [state]);

    return (
        <WatchlistContext.Provider value={value}>
            {children}
        </WatchlistContext.Provider>
    );
}

export function useWatchlist() {
    const context = useContext(WatchlistContext);

    if (!context) {
        throw new Error('useWatchlist must be used inside WatchlistProvider');
    }

    return context;
}

function parseWatchlistItems(value: unknown): WatchlistItem[] {
    if (!Array.isArray(value)) {
        return [];
    }

    return value.filter(isWatchlistItem);
}

function isWatchlistItem(value: unknown): value is WatchlistItem {
    if (!value || typeof value !== 'object') {
        return false;
    }

    const item = value as Partial<WatchlistItem>;

    return (
        typeof item.id === 'number' &&
        (item.mediaType === 'movie' || item.mediaType === 'tv') &&
        typeof item.title === 'string' &&
        (typeof item.posterUrl === 'string' || item.posterUrl === null) &&
        (typeof item.year === 'string' || item.year === null) &&
        (typeof item.rating === 'number' || item.rating === null) &&
        typeof item.note === 'string' &&
        ['planned', 'watching', 'completed', 'paused'].includes(item.status ?? '') &&
        typeof item.savedAt === 'string'
    );
}
