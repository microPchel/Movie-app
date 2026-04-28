'use client';

import { useEffect, useState } from 'react';
import MediaCard from '@/components/Cards/MediaCard';
import type { MediaCard as MediaCardItem } from '@/lib/tmdb/types';
import SegmentedControl from '@/components/SegmentComponent';

type DiscoverResponse = {
    items: MediaCardItem[];
};

type ViewMode = 'movies' | 'series';
type SortBy = 'default' | 'rating' | 'year' | 'title';

type DiscoverFilters = {
    query: string;
    minRating: string;
    year: string;
    sortBy: SortBy;
};

const DEFAULT_FILTERS: DiscoverFilters = {
    query: '',
    minRating: '',
    year: '',
    sortBy: 'default',
};

function buildDiscoverUrl(page: number, view: ViewMode, filters: DiscoverFilters) {
    const searchParams = new URLSearchParams({
        page: String(page),
        view,
        sortBy: filters.sortBy,
    });

    if (filters.query.trim()) {
        searchParams.set('query', filters.query.trim());
    }

    if (filters.minRating.trim()) {
        searchParams.set('minRating', filters.minRating.trim());
    }

    if (filters.year.trim()) {
        searchParams.set('year', filters.year.trim());
    }

    return `/api/discover?${searchParams.toString()}`;
}

async function getDiscover(
    page: number,
    view: ViewMode,
    filters: DiscoverFilters,
): Promise<DiscoverResponse> {
    const response = await fetch(buildDiscoverUrl(page, view, filters), {
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to load discover data');
    }

    return response.json();
}

function mergeUniqueItems(prev: MediaCardItem[], next: MediaCardItem[]) {
    const merged = [...prev, ...next];
    const seen = new Set<string>();

    return merged.filter((item) => {
        const key = `${item.mediaType}-${item.id}`;

        if (seen.has(key)) {
            return false;
        }

        seen.add(key);
        return true;
    });
}

export default function FromDiscover() {
    const [items, setItems] = useState<MediaCardItem[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [view, setView] = useState<ViewMode>('movies');
    const [filters, setFilters] = useState<DiscoverFilters>(DEFAULT_FILTERS);

    useEffect(() => {
        void loadFirstPage();
    }, [view, filters.query, filters.minRating, filters.year, filters.sortBy]);

    async function loadFirstPage() {
        try {
            setLoading(true);
            setError(null);

            const data = await getDiscover(1, view, filters);

            setItems(data.items);
            setPage(1);
        } catch (err) {
            setItems([]);
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    }

    async function loadMore() {
        if (loading) return;

        try {
            setLoading(true);
            setError(null);

            const nextPage = page + 1;
            const data = await getDiscover(nextPage, view, filters);

            setItems((prev) => mergeUniqueItems(prev, data.items));
            setPage(nextPage);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    }

    function updateFilter<K extends keyof DiscoverFilters>(
        key: K,
        value: DiscoverFilters[K],
    ) {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    }

    function resetFilters() {
        setFilters(DEFAULT_FILTERS);
    }

    return (
        <>
            <main className="mx-auto flex max-w-7xl flex-col gap-4 px-6 pt-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold text-white">
                            {view === 'movies' ? 'Популярные фильмы' : 'Популярные сериалы'}
                        </h2>
                    </div>

                    <SegmentedControl<ViewMode>
                        value={view}
                        onChange={setView}
                        options={[
                            { label: 'Фильмы', value: 'movies' },
                            { label: 'Сериалы', value: 'series' },
                        ]}
                    />
                </div>

                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                    <input
                        type="text"
                        value={filters.query}
                        onChange={(event) => updateFilter('query', event.target.value)}
                        placeholder="Поиск по названию"
                        className="h-11 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-zinc-700"
                    />

                    <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={filters.minRating}
                        onChange={(event) => updateFilter('minRating', event.target.value)}
                        placeholder="Мин. рейтинг"
                        className="h-11 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-zinc-700"
                    />

                    <input
                        type="number"
                        min="1900"
                        max="2099"
                        value={filters.year}
                        onChange={(event) => updateFilter('year', event.target.value)}
                        placeholder="Год, например 2024"
                        className="h-11 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-zinc-700"
                    />

                    <select
                        value={filters.sortBy}
                        onChange={(event) => updateFilter('sortBy', event.target.value as SortBy)}
                        className="h-11 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition focus:border-zinc-700"
                    >
                        <option value="default">Без сортировки</option>
                        <option value="rating">Сначала высокий рейтинг</option>
                        <option value="year">Сначала новые</option>
                        <option value="title">По названию</option>
                    </select>

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="h-11 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium text-white transition hover:border-zinc-700 hover:bg-zinc-800"
                    >
                        Сбросить фильтры
                    </button>
                </div>
            </main>

            <section className="mx-auto mt-6 max-w-7xl px-6">
                {error ? (
                    <DiscoverMessage
                        label="Error state"
                        title="Не удалось загрузить discover"
                        text="Проверь API route или попробуй обновить список ещё раз. Приложение не падает в белый экран, а показывает управляемую ошибку."
                    >
                        <button
                            type="button"
                            onClick={loadFirstPage}
                            className="mt-5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                        >
                            Повторить запрос
                        </button>
                    </DiscoverMessage>
                ) : items.length === 0 && !loading ? (
                    <DiscoverMessage
                        label="Empty state"
                        title="Ничего не найдено"
                        text={view === 'movies'
                            ? 'Фильмы по выбранным фильтрам не найдены. Попробуй убрать год, снизить рейтинг или изменить запрос.'
                            : 'Сериалы по выбранным фильтрам не найдены. Попробуй изменить параметры поиска.'}
                    />
                ) : (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                        {items.map((item) => (
                            <MediaCard
                                key={`${item.mediaType}-${item.id}`}
                                item={item}
                            />
                        ))}
                    </div>
                )}
            </section>

            <button
                onClick={loadMore}
                disabled={loading || Boolean(error)}
                className="mx-auto mt-10 mb-30 flex h-10 w-full max-w-xl items-center justify-center rounded-2xl bg-white text-sm text-black transition hover:bg-[#fffafa] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
                {loading ? 'Загрузка...' : 'Показать еще'}
            </button>
        </>
    );
}

function DiscoverMessage({
    label,
    title,
    text,
    children,
}: {
    label: string;
    title: string;
    text: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="rounded-[2rem] border border-dashed border-zinc-700 bg-zinc-950 p-10 text-center text-white">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-red-500">
                {label}
            </p>
            <h3 className="mt-3 text-3xl font-bold">{title}</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                {text}
            </p>
            {children}
        </div>
    );
}
