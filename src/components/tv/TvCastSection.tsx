import ActorCard from '@/components/actor/ActorCard';
import type { TvCastItem, TvCrewItem } from '@/lib/tmdb/types';

type TvCastSectionProps = {
    cast: TvCastItem[];
    crew: TvCrewItem[];
};

export default function TvCastSection({ cast, crew }: TvCastSectionProps) {
    const creators = crew.filter((person) => (
        person.job === 'Creator' ||
        person.job === 'Executive Producer' ||
        person.department === 'Writing' ||
        person.department === 'Directing'
    ));

    return (
        <section className="mx-auto max-w-7xl px-6 py-8">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h2 className="mt-2 text-3xl font-bold">
                        Актёры
                    </h2>
                </div>
            </div>

            {cast.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {cast.slice(0, 12).map((actor) => (
                        <ActorCard
                            key={`${actor.id}-${actor.character}`}
                            actor={actor}
                        />
                    ))}
                </div>
            ) : (
                <EmptyBlock text="Актёры не найдены." />
            )}

            {creators.length > 0 && (
                <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                    <h3 className="text-xl font-bold">Закулисье</h3>

                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {creators.slice(0, 8).map((person) => (
                            <div
                                key={`${person.id}-${person.job}-${person.department}`}
                                className="rounded-2xl bg-zinc-900 p-4"
                            >
                                <p className="font-semibold">{person.name}</p>
                                <p className="mt-1 text-sm text-zinc-400">
                                    {person.job || person.department || 'Crew'}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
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
