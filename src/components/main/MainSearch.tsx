'use client';

import { useEffect, useMemo, useState } from 'react';

import MediaCard from '@/components/Cards/MediaCard';
import type { MediaCard as MediaCardItem } from '@/lib/tmdb/types';

type SearchMediaType = 'movie' | 'tv';

type SearchResponse = {
    items: MediaCardItem[];
    page: number;
    totalPages: number;
    totalResults: number;
};

const mediaTabs: { value: SearchMediaType; label: string }[] = [
    { value: 'movie', label: 'Movies' },
    { value: 'tv', label: 'TV Shows' },
];

export default function MainSearch() {
    const [query, setQuery] = useState('');
    const [mediaType, setMediaType] = useState<SearchMediaType>('movie');
    const [items, setItems] = useState<MediaCardItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [totalResults, setTotalResults] = useState(0);

    const normalizedQuery = useMemo(() => query.trim(), [query]);

    useEffect(() => {
        if (!normalizedQuery) {
            setItems([]);
            setTotalResults(0);
            setError('');
            setIsLoading(false);
            return;
        }

        const controller = new AbortController();
        const timeoutId = window.setTimeout(async () => {
            try {
                setIsLoading(true);
                setError('');

                const searchParams = new URLSearchParams({
                    query: normalizedQuery,
                    mediaType,
                });

                const response = await fetch(`/api/search?${searchParams.toString()}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error('Search request failed');
                }

                const data = (await response.json()) as SearchResponse;
                setItems(data.items || []);
                setTotalResults(data.totalResults || 0);
            } catch (searchError) {
                if (searchError instanceof DOMException && searchError.name === 'AbortError') {
                    return;
                }

                setItems([]);
                setTotalResults(0);
                setError('Не удалось выполнить поиск. Попробуй ещё раз.');
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }, 350);

        return () => {
            window.clearTimeout(timeoutId);
            controller.abort();
        };
    }, [normalizedQuery, mediaType]);

    const hasQuery = normalizedQuery.length > 0;
    const resultLabel = mediaType === 'movie' ? 'фильмов' : 'сериалов';

    return (
        <section className="border-b border-zinc-800 bg-zinc-950 px-6 py-10 text-white">
            <div className="mx-auto max-w-7xl">
                <div className="max-w-3xl">
                    <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
                        Найди фильм или сериал
                    </h1>
                </div>

                <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-900/70 p-4 shadow-2xl shadow-black/30">
                    <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-zinc-300">
                                Название
                            </span>

                            <input
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder={mediaType === 'movie' ? 'Например: Interstellar' : 'Например: Breaking Bad'}
                                className="h-12 w-full rounded-2xl border border-zinc-700 bg-black/40 px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                            />
                        </label>

                        <div>
                            <span className="mb-2 block text-sm font-medium text-zinc-300">
                                Тип
                            </span>

                            <div className="flex h-12 rounded-2xl border border-zinc-700 bg-black/40 p-1">
                                {mediaTabs.map((tab) => {
                                    const isActive = mediaType === tab.value;

                                    return (
                                        <button
                                            key={tab.value}
                                            type="button"
                                            onClick={() => setMediaType(tab.value)}
                                            className={`rounded-xl px-5 text-sm font-medium transition ${
                                                isActive
                                                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                                                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-400">
                        <p>
                            {hasQuery
                                ? isLoading
                                    ? 'Ищу совпадения...'
                                    : `Найдено ${totalResults} ${resultLabel}`
                                : 'Начни вводить название, чтобы увидеть результаты.'}
                        </p>

                        {hasQuery && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                            >
                                Очистить
                            </button>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-200">
                        {error}
                    </div>
                )}

                {hasQuery && !isLoading && !error && items.length === 0 && (
                    <div className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900/60 px-6 py-10 text-center">
                        <h2 className="text-xl font-semibold">Ничего не найдено</h2>
                        <p className="mt-2 text-sm text-zinc-400">
                            Попробуй другое название или переключи тип поиска между Movies и TV Shows.
                        </p>
                    </div>
                )}

                {hasQuery && items.length > 0 && (
                    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                        {items.slice(0, 12).map((item) => (
                            <MediaCard
                                key={`${item.mediaType}-${item.id}`}
                                item={item}
                            />
                        ))}
                    </div>
                )}

                {isLoading && (
                    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="h-[360px] animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900"
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
