import WatchlistButton from '@/components/watchlist/WatchlistButton';
import type { TvFullDetails } from '@/lib/tmdb/types';
import {
    formatDate,
    formatRating,
    formatRuntime,
    getContentRatingLabel,
    getStatusLabel,
    getTotalWatchTimeLabel,
} from './TvShowPageUtils';

type TvShowHeroProps = {
    tvShow: TvFullDetails;
};

export default function TvShowHero({ tvShow }: TvShowHeroProps) {
    const info = tvShow.basicInformation;

    return (
        <section className="relative overflow-hidden border-b border-zinc-900">
            {info.backdropUrl && (
                <div className="absolute inset-0">
                    <img
                        src={info.backdropUrl}
                        alt={info.name}
                        className="h-full w-full object-cover opacity-35"
                    />
                   
                </div>
            )}

            <div className="relative mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[320px_1fr]">
                <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl shadow-black/50">
                    {info.posterUrl ? (
                        <img
                            src={info.posterUrl}
                            alt={info.name}
                            className="aspect-[2/3] h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[2/3] h-full w-full items-center justify-center text-sm text-zinc-500">
                            Poster not found
                        </div>
                    )}
                </div>

                <div className="flex flex-col justify-center">
                    <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight md:text-7xl">
                        {info.name}
                    </h1>

                    {info.tagline && (
                        <p className="mt-4 max-w-3xl text-lg text-zinc-300">
                            {info.tagline}
                        </p>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                        {info.genres.map((genre) => (
                            <span
                                key={genre}
                                className="rounded-full border border-zinc-700 bg-black/40 px-4 py-2 text-sm text-zinc-200"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>

                    <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-200">
                        {info.overview || 'Описание сериала пока не добавлено.'}
                    </p>

                    <WatchlistButton
                        className="mt-7"
                        item={{
                            id: info.id,
                            mediaType: 'tv',
                            title: info.name,
                            posterUrl: info.posterUrl,
                            year: info.year,
                            rating: info.rating,
                        }}
                    />

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <HeroInfoCard title="Status" value={getStatusLabel(info.status)} accent={info.in_production} />
                        <HeroInfoCard title="Seasons" value={String(info.number_of_seasons ?? '—')} />
                        <HeroInfoCard title="Episodes" value={String(info.number_of_episodes ?? '—')} />
                        <HeroInfoCard title="Watch time" value={getTotalWatchTimeLabel(tvShow)} />
                        <HeroInfoCard title="Rating" value={`★ ${formatRating(info.vote_average)}`} />
                        <HeroInfoCard title="Age rating" value={getContentRatingLabel(tvShow.contentRatings)} />
                        <HeroInfoCard title="First air" value={formatDate(info.first_air_date)} />
                        <HeroInfoCard title="Episode runtime" value={formatRuntime(info.episode_run_time)} />
                    </div>

                    {info.networks.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="text-sm text-zinc-500">Networks:</span>
                            {info.networks.slice(0, 5).map((network) => (
                                <span
                                    key={network.id}
                                    className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-zinc-200"
                                >
                                    {network.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

type HeroInfoCardProps = {
    title: string;
    value: string;
    accent?: boolean;
};

function HeroInfoCard({ title, value, accent = false }: HeroInfoCardProps) {
    return (
        <div className={`rounded-2xl border p-4 ${accent ? 'border-red-500/50 bg-red-500/10' : 'border-zinc-800 bg-zinc-950/80'}`}>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{title}</p>
            <p className="mt-2 line-clamp-2 text-lg font-bold text-white">{value}</p>
        </div>
    );
}
