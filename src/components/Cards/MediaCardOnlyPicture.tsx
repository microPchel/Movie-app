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
        </Link>
    );
}