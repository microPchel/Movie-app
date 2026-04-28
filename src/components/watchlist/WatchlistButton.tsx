'use client';

import Link from 'next/link';

import { useWatchlist } from '@/features/watchlist/WatchlistContext';
import type { WatchlistItem } from '@/features/watchlist/watchlistTypes';

type WatchlistButtonProps = {
    item: Omit<WatchlistItem, 'note' | 'status' | 'savedAt'>;
    className?: string;
};

export default function WatchlistButton({ item, className = '' }: WatchlistButtonProps) {
    const { addToWatchlist, removeFromWatchlist, isSaved } = useWatchlist();
    const saved = isSaved(item.id, item.mediaType);

    function handleClick() {
        if (saved) {
            removeFromWatchlist(item.id, item.mediaType);
            return;
        }

        addToWatchlist(item);
    }

    return (
        <div className={`flex flex-wrap items-center gap-3 ${className}`}>
            <button
                type="button"
                onClick={handleClick}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    saved
                        ? 'border border-red-500/40 bg-red-500/10 text-red-200 hover:bg-red-500/20'
                        : 'bg-white text-black hover:bg-zinc-200'
                }`}
            >
                {saved ? 'Убрать из watchlist' : 'Сохранить в watchlist'}
            </button>

            {saved && (
                <Link
                    href="/watchlist"
                    className="rounded-full border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-900"
                >
                    Открыть watchlist
                </Link>
            )}
        </div>
    );
}
