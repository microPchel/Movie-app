import type { PersonDetailsView } from '@/lib/tmdb/types';

type ActorBiographySectionProps = {
    person: PersonDetailsView;
};

export default function ActorBiographySection({ person }: ActorBiographySectionProps) {
    return (
        <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-red-500">
                Биография
            </p>
            <div className="mt-4 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 md:p-8">
                <p className="whitespace-pre-line text-base leading-8 text-zinc-300">
                    {person.biography || 'Биография отсутствует в TMDB.'}
                </p>
            </div>
        </div>
    );
}
