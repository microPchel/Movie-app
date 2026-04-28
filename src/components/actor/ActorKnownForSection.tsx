import type { PersonMediaCredit } from '@/lib/tmdb/types';
import ActorCreditCard from './ActorCreditCard';

type ActorKnownForSectionProps = {
    items: PersonMediaCredit[];
};

export default function ActorKnownForSection({ items }: ActorKnownForSectionProps) {
    return (
        <section className="mx-auto max-w-7xl px-6 py-8">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <h2 className="mt-2 text-3xl font-bold">Где вы могли его видеть</h2>
                </div>
            </div>

            {items.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {items.map((item) => (
                        <ActorCreditCard key={`${item.mediaType}-${item.id}`} item={item} />
                    ))}
                </div>
            ) : (
                <EmptyBlock text="Заметные работы не найдены." />
            )}
        </section>
    );
}

function EmptyBlock({ text }: { text: string }) {
    return (
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
            {text}
        </div>
    );
}
