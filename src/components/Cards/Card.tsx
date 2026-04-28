import MediaCard from '@/components/Cards/MediaCard';
import type { MediaCard, MediaCard as MediaCardItem } from '@/lib/tmdb/types';
import MediaCircularCarousel from '@/components/Cards/MediaCircularCarousel';
import CardText from "@/components/Cards/CardText";

type RandomMoviesResponse = {
    items: MediaCardItem[];
    page: number;
};

type RandomTvResponce = {
    items: MediaCardItem[];
    page: number;
};

type HomeResponce = {
    trending: MediaCardItem[];
    popularMovies: MediaCardItem[];
    popularTv: MediaCardItem[];
    nowPlaying: MediaCardItem[];
    topRated: MediaCardItem[];
}

async function getRandomMovies(count = 12): Promise<RandomMoviesResponse> {
    const response = await fetch(
        `http://localhost:3000/api/card?count=${count}`,
        { cache: 'no-store' }
    );

    if (!response.ok) {
        throw new Error('Failed to load random movies');
    }

    return response.json();
}

async function getRandomTv(count = 6): Promise<RandomTvResponce> {
    const responce = await fetch(
        `http://localhost:3000/api/tvData?count=${count}`,
        { cache: 'no-store' }
    );
    if (!responce.ok) {
        const text = await responce.text();
        console.log('error body:', text);
        throw new Error('Failed to load random tv');
    }
    return responce.json();
}

async function getHomeData(): Promise<HomeResponce> {
    const responce = await fetch(`http://localhost:3000/api/home`, {
        cache: 'no-store',
    });

    if (!responce.ok) {
        throw new Error("Failed to load homeData");
    }

    return responce.json();
} 

export default async function Page() {
    const dataMovie = await getRandomMovies(6);
    const dataTV = await getRandomTv(6);
    const bigData = await getHomeData();
    const topRatedMovie = bigData.topRated.slice(0, 6);

    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
            <section className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Случайные фильмы</h1>
                </div>

                {dataMovie.items.length === 0 ? (
                    <p className="text-zinc-400">Фильмы не найдены.</p>
                ) : (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                            {dataMovie.items.map((item) => (
                            <MediaCard
                                key={`${item.mediaType}-${item.id}`}
                                item={item}
                            />
                        ))}
                    </div>
                )}
            </section>

            <section className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Лучшие фильмы</h1>
                </div>

                {topRatedMovie.length === 0 ? (
                    <p className="text-zinc-400">Фильмы не найдены.</p>
                ) : (
                    <MediaCircularCarousel items={topRatedMovie} />
                )}
            </section>

            <section className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Случайные сериалы</h1>
                </div>

                {dataTV.items.length === 0 ? (
                    <p className="text-zink-400">Сериалы не найдены</p>
                ) : (
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                            {dataTV.items.map((item) => (
                                <MediaCard
                                    key={`${item.mediaType}-${item.id}`}
                                    item={item}
                                />
                            ))}
                        </div>
                    )            
                }
            </section>
            <section className="mx-auto max-w-7xl">
                {topRatedMovie.length === 0 ? (
                    <p className="text-zinc-400">Фильмы не найдены.</p>
                ) : (
                        <CardText items={topRatedMovie} />
                )}
            </section>
        </main>
    );
}