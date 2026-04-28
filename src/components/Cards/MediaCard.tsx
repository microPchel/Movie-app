import Link from 'next/link';
import type { MediaCard as MediaCardItem } from '@/lib/tmdb/types';

type MediaCardProps = {
    item: MediaCardItem;
};

function getHref(item: MediaCardItem) {
    return item.mediaType === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`;
}

export default function MediaCard({ item }: MediaCardProps) {
    return (
        <Link
            href={getHref(item)}
            className="block overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:-translate-y-1 hover:border-zinc-700 hover:shadow-xl"
        >
            <div className="aspect-[2/3] w-full bg-zinc-800">
                {item.posterUrl ? (
                    <img
                        src={item.posterUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
                        Нет постера
                    </div>
                )}
            </div>

            <div className="p-4">
                <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
                    <span className="rounded-full bg-zinc-800 px-2 py-1 uppercase tracking-wide">
                        {item.mediaType}
                    </span>
                    <span>{item.year ?? '—'}</span>
                    <span>★ {item.rating?.toFixed(1) ?? '—'}</span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-base font-semibold text-white">
                    {item.title}
                </h3>

                <p className="line-clamp-3 text-sm text-zinc-300">
                    {item.overview || 'Описание отсутствует.'}
                </p>
            </div>
        </Link>
    );
}