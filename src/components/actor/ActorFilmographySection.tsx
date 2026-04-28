import type { PersonMediaCredit } from '@/lib/tmdb/types';
import ActorWorkRow from './ActorWorkRow';

type ActorFilmographySectionProps = {
    label: string;
    title: string;
    items: PersonMediaCredit[];
    emptyText: string;
    className?: string;
};

export default function ActorFilmographySection({
    label,
    title,
    items,
    emptyText,
    className = '',
}: ActorFilmographySectionProps) {
    return (
        <section className={`mx-auto max-w-7xl px-6 py-8 ${className}`}>
            <div className="mb-6">
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-red-500">
                    {label}
                </p>
                <h2 className="mt-2 text-3xl font-bold">{title}</h2>
            </div>

            {items.length > 0 ? (
                <div className="grid gap-4 lg:grid-cols-2">
                    {items.map((item) => (
                        <ActorWorkRow key={`${item.mediaType}-${item.id}`} item={item} />
                    ))}
                </div>
            ) : (
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
                    {emptyText}
                </div>
            )}
        </section>
    );
}
