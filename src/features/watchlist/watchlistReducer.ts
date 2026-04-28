import type {
    WatchlistAction,
    WatchlistItem,
    WatchlistState,
} from './watchlistTypes';

export const initialWatchlistState: WatchlistState = {
    items: [],
    hydrated: false,
};

function isSameItem(item: WatchlistItem, id: number, mediaType: string) {
    return item.id === id && item.mediaType === mediaType;
}

export function watchlistReducer(
    state: WatchlistState,
    action: WatchlistAction,
): WatchlistState {
    switch (action.type) {
        case 'hydrate':
            return {
                items: action.payload,
                hydrated: true,
            };

        case 'add': {
            const alreadyExists = state.items.some((item) => (
                isSameItem(item, action.payload.id, action.payload.mediaType)
            ));

            if (alreadyExists) {
                return state;
            }

            return {
                ...state,
                items: [
                    {
                        ...action.payload,
                        note: '',
                        status: 'planned',
                        savedAt: new Date().toISOString(),
                    },
                    ...state.items,
                ],
            };
        }

        case 'remove':
            return {
                ...state,
                items: state.items.filter((item) => !isSameItem(
                    item,
                    action.payload.id,
                    action.payload.mediaType,
                )),
            };

        case 'updateNote':
            return {
                ...state,
                items: state.items.map((item) => (
                    isSameItem(item, action.payload.id, action.payload.mediaType)
                        ? { ...item, note: action.payload.note }
                        : item
                )),
            };

        case 'updateStatus':
            return {
                ...state,
                items: state.items.map((item) => (
                    isSameItem(item, action.payload.id, action.payload.mediaType)
                        ? { ...item, status: action.payload.status }
                        : item
                )),
            };

        default:
            return state;
    }
}
