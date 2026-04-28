import type { TvEpisodePreview } from '@/lib/tmdb/types';
import {
    formatDate,
    formatRating,
    formatRuntime,
    getStatusLabel,
} from './TvShowPageUtils';

type TvEpisodeStatusSectionProps = {
    lastEpisode: TvEpisodePreview;
    nextEpisode: TvEpisodePreview;
    inProduction: boolean;
    status: string;
};

export default function TvEpisodeStatusSection({
    lastEpisode,
    nextEpisode,
    inProduction,
    status,
}: TvEpisodeStatusSectionProps) {
    return (
        <section className="mx-auto max-w-7xl px-6 py-8">
            <div className="grid gap-5 lg:grid-cols-[0.7fr_1fr_1fr]">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
                    <h3 className="mt-3 text-2xl font-bold">
                        {getStatusLabel(status)}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">
                        {inProduction
                            ? 'Сериал ещё живой: страница должна помогать следить за продолжением.'
                            : 'Сериал не находится в активном производстве по данным TMDB.'}
                    </p>
                </div>

                <EpisodeCard
                    label="Последний эпизод"
                    episode={lastEpisode}
                    emptyText="Последний эпизод не указан."
                />

                <EpisodeCard
                    label="Следующий эпизод"
                    episode={nextEpisode}
                    emptyText="Следующий эпизод пока не указан."
                    accent
                />
            </div>
        </section>
    );
}

type EpisodeCardProps = {
    label: string;
    episode: TvEpisodePreview | null;
    emptyText: string;
    accent?: boolean;
};

function EpisodeCard({ label, episode, emptyText, accent = false }: EpisodeCardProps) {
    return (
        <article className={`overflow-hidden rounded-3xl border bg-zinc-950 ${
            accent ? 'border-red-500/40' : 'border-zinc-800'
        }`}>
            {episode?.stillUrl ? (
                <img
                    src={episode.stillUrl}
                    alt={episode.name}
                    className="aspect-video w-full object-cover"
                />
            ) : (
                <div className="flex aspect-video w-full items-center justify-center bg-zinc-900 text-sm text-zinc-500">
                    No image
                </div>
            )}

            <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-red-500">
                    {label}
                </p>

                {episode ? (
                    <>
                        <h3 className="mt-2 line-clamp-2 text-xl font-bold">
                            S{episode.season_number} E{episode.episode_number}: {episode.name}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-500">
                            <span>{formatDate(episode.air_date)}</span>
                            <span>{formatRuntime(episode.runtime)}</span>
                            <span>★ {formatRating(episode.vote_average)}</span>
                        </div>

                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">
                            {episode.overview || 'Описание эпизода пока не добавлено.'}
                        </p>
                    </>
                ) : (
                    <p className="mt-3 text-sm text-zinc-400">
                        {emptyText}
                    </p>
                )}
            </div>
        </article>
    );
}
