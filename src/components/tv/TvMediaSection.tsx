import MediaCard from '@/components/Cards/MediaCard';
import type { MediaCard as MediaCardItem, TvFullDetails } from '@/lib/tmdb/types';
import {
    getMainTrailer,
    getProviderItems,
    mapTvSimilarToMediaCard,
} from './TvShowPageUtils';

type TvMediaSectionProps = {
    tvShow: TvFullDetails;
};

export default function TvMediaSection({ tvShow }: TvMediaSectionProps) {
    const mainTrailer = getMainTrailer(tvShow.trailer);
    const providers = getProviderItems(tvShow.providers);
    const recommendations = tvShow.recommendations.slice(0, 12);
    const similar = tvShow.similar.slice(0, 12).map(mapTvSimilarToMediaCard);
    const images = tvShow.images.backdrops.slice(0, 6);

    return (
        <section className="mx-auto max-w-7xl px-6 py-8 pb-16">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                    <div className="mt-5 aspect-video overflow-hidden rounded-2xl bg-zinc-900">
                        {mainTrailer ? (
                            <iframe
                                className="h-full w-full"
                                src={`https://www.youtube.com/embed/${mainTrailer.key}`}
                                title={mainTrailer.name}
                                allowFullScreen
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-zinc-500">
                                Trailer not found
                            </div>
                        )}
                    </div>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                    <h2 className="mt-2 text-3xl font-bold">Где смотреть</h2>

                    {providers.length > 0 ? (
                        <div className="mt-5 grid grid-cols-2 gap-3">
                            {providers.slice(0, 8).map((provider) => (
                                <div
                                    key={provider.provider_id}
                                    className="flex items-center gap-3 rounded-2xl bg-zinc-900 p-3"
                                >
                                    {provider.logo_path ? (
                                        <img
                                            src={provider.logo_path}
                                            alt={provider.provider_name}
                                            className="h-10 w-10 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="h-10 w-10 rounded-lg bg-zinc-800" />
                                    )}

                                    <p className="line-clamp-2 text-sm font-medium">
                                        {provider.provider_name}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="mt-5 text-sm text-zinc-400">
                            Провайдеры для выбранного региона не найдены.
                        </p>
                    )}

                    {tvShow.providers?.link && (
                        <a
                            href={tvShow.providers.link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 inline-flex rounded-full border border-zinc-700 px-5 py-2 text-sm text-zinc-200 transition hover:border-red-500 hover:text-white"
                        >
                            Открыть TMDB providers
                        </a>
                    )}
                </div>
            </div>

            {images.length > 0 && (
                <div className="mt-8">
                    <h2 className="mt-2 text-3xl font-bold">Кадры и постеры</h2>

                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                        {images.map((image, index) => (
                            <div
                                key={image.file_path ?? index}
                                className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
                            >
                                {image.file_path && (
                                    <img
                                        src={image.file_path}
                                        alt="TV show backdrop"
                                        className="aspect-video w-full object-cover"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <MediaGrid
                title="Что открыть следующим"
                items={recommendations}
            />

            <MediaGrid
                title="Похожие сериалы"
                items={similar}
            />
        </section>
    );
}

type MediaGridProps = {
    title: string;
    items: MediaCardItem[];
};

function MediaGrid({ title, items }: MediaGridProps) {
    if (items.length === 0) {
        return null;
    }

    return (
        <div className="mt-10">
            <h2 className="mt-2 text-3xl font-bold">{title}</h2>

            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                {items.map((item) => (
                    <MediaCard
                        key={`${item.mediaType}-${item.id}`}
                        item={item}
                    />
                ))}
            </div>
        </div>
    );
}
