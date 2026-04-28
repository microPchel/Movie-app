"use client";

import { useEffect, useState } from 'react';

import type {
    TvSeasonDetails,
    TvSeasonSummaryView,
} from '@/lib/tmdb/types';
import {
    formatDate,
    formatRating,
    formatRuntime,
} from './TvShowPageUtils';

type TvSeasonExplorerProps = {
    seriesId: number;
    seasons: TvSeasonSummaryView[];
    initialSeason: TvSeasonDetails | null;
};

export default function TvSeasonExplorer({
    seriesId,
    seasons,
    initialSeason,
}: TvSeasonExplorerProps) {
    const firstSeasonNumber = initialSeason?.season_number ?? seasons[0]?.season_number ?? 1;
    const [activeSeason, setActiveSeason] = useState(firstSeasonNumber);
    const [seasonDetails, setSeasonDetails] = useState<TvSeasonDetails | null>(initialSeason);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (seasonDetails?.season_number === activeSeason) {
            return;
        }

        let cancelled = false;
        setIsLoading(true);

        fetch(`/api/detailsTvShow/${seriesId}/season/${activeSeason}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to load season');
                }

                return response.json();
            })
            .then((data: TvSeasonDetails) => {
                if (!cancelled) {
                    setSeasonDetails(data);
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setSeasonDetails(null);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setIsLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [activeSeason, seasonDetails?.season_number, seriesId]);

    return (
        <section className="mx-auto max-w-7xl px-6 py-10">
            {seasons.length > 0 ? (
                <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
                    {seasons.map((season) => (
                        <button
                            key={season.id}
                            type="button"
                            onClick={() => setActiveSeason(season.season_number)}
                            className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${
                                activeSeason === season.season_number
                                    ? 'border-red-500 bg-red-500 text-white'
                                    : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600'
                            }`}
                        >
                            {season.name}
                        </button>
                    ))}
                </div>
            ) : (
                <EmptyBlock text="Сезоны не найдены." />
            )}

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5 md:p-6">
                {isLoading ? (
                    <EmptyBlock text="Загружаю сезон..." />
                ) : seasonDetails ? (
                    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
                        <div>
                            <div className="overflow-hidden rounded-2xl bg-zinc-900">
                                {seasonDetails.posterUrl ? (
                                    <img
                                        src={seasonDetails.posterUrl}
                                        alt={seasonDetails.name}
                                        className="aspect-[2/3] w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex aspect-[2/3] items-center justify-center text-sm text-zinc-500">
                                        No poster
                                    </div>
                                )}
                            </div>

                            <div className="mt-4 rounded-2xl bg-zinc-900 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                                    Дата выхода в эфир
                                </p>
                                <p className="mt-2 font-semibold">{formatDate(seasonDetails.air_date)}</p>
                            </div>
                        </div>

                        <div>
                            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                                <div>
                                    <h3 className="text-3xl font-bold">{seasonDetails.name}</h3>
                                    <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">
                                        {seasonDetails.overview || 'Описание сезона пока не добавлено.'}
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm text-zinc-300">
                                    {seasonDetails.episodes.length} эп.
                                </div>
                            </div>

                            <div className="mt-6 space-y-4">
                                {seasonDetails.episodes.map((episode) => (
                                    <article
                                        key={episode.id}
                                        className="grid gap-4 rounded-2xl border border-zinc-800 bg-black/40 p-4 transition hover:border-zinc-600 md:grid-cols-[180px_1fr]"
                                    >
                                        <div className="overflow-hidden rounded-xl bg-zinc-900">
                                            {episode.stillUrl ? (
                                                <img
                                                    src={episode.stillUrl}
                                                    alt={episode.name}
                                                    className="aspect-video h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex aspect-video h-full w-full items-center justify-center text-xs text-zinc-500">
                                                    No still
                                                </div>
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                                                <span className="rounded-full bg-zinc-800 px-2 py-1 text-zinc-300">
                                                    E{episode.episode_number}
                                                </span>
                                                <span>{formatDate(episode.air_date)}</span>
                                                <span>{formatRuntime(episode.runtime)}</span>
                                                <span>★ {formatRating(episode.vote_average)}</span>
                                            </div>

                                            <h4 className="line-clamp-2 text-lg font-bold text-white">
                                                {episode.name || `Episode ${episode.episode_number}`}
                                            </h4>

                                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-400">
                                                {episode.overview || 'Описание эпизода пока не добавлено.'}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <EmptyBlock text="Данные сезона не загрузились." />
                )}
            </div>
        </section>
    );
}

function EmptyBlock({ text }: { text: string }) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
            {text}
        </div>
    );
}
