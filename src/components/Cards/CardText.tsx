import MediaCardOnlyPicture from '@/components/Cards/MediaCardOnlyPicture';
import type { MediaCard as MediaCardItem } from '@/lib/tmdb/types';

type HomeResponce = {
    trending: MediaCardItem[];
    popularMovies: MediaCardItem[];
    popularTv: MediaCardItem[];
    nowPlaying: MediaCardItem[];
    topRated: MediaCardItem[];
};

async function getBestFilm(count = 1): Promise<HomeResponce> {
    const responce = await fetch(`http://localhost:3000/api/home?count=${count}`, {
        cache: 'no-store',
    });

    if (!responce.ok) {
        throw new Error('Failed to load TrendingFilm');
    }

    return responce.json();
}

export default async function BestFilm() {
    const data = await getBestFilm(1);
    const bestFilm = data.trending[0];

    if (!bestFilm) {
        return (
            <section className="mx-auto max-w-7xl px-4 py-10">
                <p className="text-zinc-400">Фильм не найден</p>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
            <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 shadow-2xl">
                <div className="grid items-stretch gap-0 lg:grid-cols-[1.3fr_0.9fr]">

                    <div className="flex h-full flex-col justify-center p-8 md:p-12">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
                            Trending now
                        </p>

                        <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl xl:text-6xl">
                            {bestFilm.title}
                        </h1>

                        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
                            <span className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 uppercase tracking-wide text-zinc-200">
                                {bestFilm.mediaType}
                            </span>
                            <span className="rounded-full border border-zinc-800 px-3 py-1">
                                {bestFilm.year ?? '—'}
                            </span>
                            <span className="rounded-full border border-zinc-800 px-3 py-1">
                                ★ {bestFilm.rating?.toFixed(1) ?? '—'}
                            </span>
                        </div>

                        <p className="max-w-2xl text-base leading-7 text-zinc-300 md:text-lg">
                            {bestFilm.overview || 'Описание отсутствует.'}
                        </p>
                    </div>

                    <div className="flex h-full items-stretch justify-center bg-zinc-950/60 p-6 md:p-8">
                        <div className="w-full max-w-sm">
                            <MediaCardOnlyPicture item={bestFilm} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}