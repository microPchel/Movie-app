import Link from 'next/link';
import type { PersonMediaCredit } from '@/lib/tmdb/types';
import { getMediaTypeLabel } from './ActorPageUtils';

type ActorWorkRowProps = {
    item: PersonMediaCredit;
};

export default function ActorWorkRow({ item }: ActorWorkRowProps) {
    return (
        <Link
            href={item.mediaType === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`}
            className="grid grid-cols-[56px_1fr] gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-3 transition hover:border-zinc-600 hover:bg-zinc-900 sm:grid-cols-[64px_1fr_auto]"
        >
            <div className="overflow-hidden rounded-xl bg-zinc-800">
                {item.posterUrl ? (
                    <img
                        src={item.posterUrl}
                        alt={item.title}
                        className="aspect-[2/3] h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex aspect-[2/3] h-full w-full items-center justify-center text-xs text-zinc-500">
                        —
                    </div>
                )}
            </div>

            <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="rounded-full bg-zinc-800 px-2 py-1 uppercase tracking-wide text-zinc-300">
                        {getMediaTypeLabel(item.mediaType)}
                    </span>
                    <span>{item.year ?? '—'}</span>
                    <span>★ {item.voteAverage?.toFixed(1) ?? '—'}</span>
                </div>

                <h3 className="line-clamp-1 text-base font-semibold text-white">
                    {item.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                    {item.roleLabel || item.department || 'Роль не указана'}
                </p>
            </div>

            <div className="hidden self-center text-sm text-zinc-500 sm:block">
                Подробнее
            </div>
        </Link>
    );
}
