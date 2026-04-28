'use client';

import Link from 'next/link';

import { useWatchlist } from '@/features/watchlist/WatchlistContext';
import {
    WATCHLIST_STATUSES,
    type WatchlistItem,
    type WatchlistStatus,
} from '@/features/watchlist/watchlistTypes';

export default function WatchlistPageClient() {
    const {
        state,
        items,
        removeFromWatchlist,
        setWatchlistNote,
        setWatchlistStatus,
    } = useWatchlist();

    const plannedCount = items.filter((item) => item.status === 'planned').length;
    const watchingCount = items.filter((item) => item.status === 'watching').length;
    const completedCount = items.filter((item) => item.status === 'completed').length;

    if (!state.hydrated) {
        return <WatchlistSkeleton />;
    }

    return (
        <main className="min-h-screen bg-black text-white">
            <section className="mx-auto max-w-7xl px-6 py-10">
                <div className="rounded-[2rem] border border-zinc-800 bg-zinc-950 p-6 md:p-8">
                    <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:items-end">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                                Watchlist
                            </h1>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <StatCard label="В планах" value={plannedCount} />
                            <StatCard label="Смотрю" value={watchingCount} />
                            <StatCard label="Готово" value={completedCount} />
                        </div>
                    </div>
                </div>

                {items.length === 0 ? (
                    <WatchlistEmptyState />
                ) : (
                    <div className="mt-8 grid gap-5">
                        {items.map((item) => (
                            <WatchlistRow
                                key={`${item.mediaType}-${item.id}`}
                                item={item}
                                onRemove={() => removeFromWatchlist(item.id, item.mediaType)}
                                onNoteChange={(note) => setWatchlistNote(item.id, item.mediaType, note)}
                                onStatusChange={(status) => setWatchlistStatus(item.id, item.mediaType, status)}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

type WatchlistRowProps = {
    item: WatchlistItem;
    onRemove: () => void;
    onNoteChange: (note: string) => void;
    onStatusChange: (status: WatchlistStatus) => void;
};

function WatchlistRow({
    item,
    onRemove,
    onNoteChange,
    onStatusChange,
}: WatchlistRowProps) {
    const href = item.mediaType === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`;

    return (
        <article className="grid gap-5 rounded-3xl border border-zinc-800 bg-zinc-950 p-4 md:grid-cols-[120px_1fr] md:p-5">
            <Link
                href={href}
                className="overflow-hidden rounded-2xl bg-zinc-900"
            >
                {item.posterUrl ? (
                    <img
                        src={item.posterUrl}
                        alt={item.title}
                        className="aspect-[2/3] h-full w-full object-cover transition hover:scale-105"
                    />
                ) : (
                    <div className="flex aspect-[2/3] h-full w-full items-center justify-center text-xs text-zinc-500">
                        No poster
                    </div>
                )}
            </Link>

            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                            <span className="rounded-full bg-zinc-900 px-3 py-1 uppercase tracking-wide">
                                {item.mediaType === 'tv' ? 'TV' : 'Movie'}
                            </span>
                            <span>{item.year ?? '—'}</span>
                            <span>★ {item.rating?.toFixed(1) ?? '—'}</span>
                        </div>

                        <Link href={href} className="group">
                            <h2 className="mt-2 text-2xl font-bold transition group-hover:text-red-300">
                                {item.title}
                            </h2>
                        </Link>

                        <p className="mt-2 text-xs text-zinc-500">
                            Добавлено: {formatSavedDate(item.savedAt)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onRemove}
                        className="rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-200 transition hover:bg-red-500/10"
                    >
                        Удалить
                    </button>
                </div>

                <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
                    <label className="block">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                            Статус
                        </span>
                        <select
                            value={item.status}
                            onChange={(event) => onStatusChange(event.target.value as WatchlistStatus)}
                            className="mt-2 h-11 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition focus:border-zinc-600"
                        >
                            {WATCHLIST_STATUSES.map((status) => (
                                <option key={status.value} value={status.value}>
                                    {status.label}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="block">
                        <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                            Заметка
                        </span>
                        <textarea
                            value={item.note}
                            onChange={(event) => onNoteChange(event.target.value)}
                            placeholder="Например: посмотреть после сессии, проверить первый сезон, советовал друг..."
                            className="mt-2 min-h-24 w-full resize-y rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-zinc-600"
                        />
                    </label>
                </div>
            </div>
        </article>
    );
}

function WatchlistEmptyState() {
    return (
        <div className="mt-8 rounded-[2rem] border border-dashed border-zinc-700 bg-zinc-950 p-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-red-500">
                Empty state
            </p>
            <h2 className="mt-3 text-3xl font-bold">В watchlist пока пусто</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                Открой фильм или сериал, нажми «Сохранить в watchlist», а потом вернись сюда:
                карточка останется даже после перезагрузки страницы.
            </p>
            <div className="mt-6 flex justify-center gap-3">
                <Link
                    href="/movie"
                    className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                    Смотреть фильмы
                </Link>
                <Link
                    href="/discover"
                    className="rounded-full border border-zinc-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900"
                >
                    Открыть discover
                </Link>
            </div>
        </div>
    );
}

function WatchlistSkeleton() {
    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white">
            <section className="mx-auto max-w-7xl animate-pulse">
                <div className="h-56 rounded-[2rem] bg-zinc-900" />
                <div className="mt-8 grid gap-5">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="h-52 rounded-3xl bg-zinc-900" />
                    ))}
                </div>
            </section>
        </main>
    );
}

function StatCard({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-black p-4">
            <p className="text-xs text-zinc-500">{label}</p>
            <p className="mt-1 text-2xl font-black">{value}</p>
        </div>
    );
}

function formatSavedDate(value: string) {
    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(new Date(value));
}
