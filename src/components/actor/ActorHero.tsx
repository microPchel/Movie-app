import type { PersonFullDetails, PersonMediaCredit } from '@/lib/tmdb/types';
import type { ActorExternalLink } from './ActorPageUtils';
import { formatPersonDate, getKnownForLine } from './ActorPageUtils';

type ActorHeroProps = {
    person: PersonFullDetails;
    knownFor: PersonMediaCredit[];
    externalLinks: ActorExternalLink[];
};

export default function ActorHero({ person, knownFor, externalLinks }: ActorHeroProps) {
    const { basicInformation } = person;

    return (
        <section className="mx-auto max-w-7xl px-6 py-10">
            <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
                <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40">
                    {basicInformation.profileUrl ? (
                        <img
                            src={basicInformation.profileUrl}
                            alt={basicInformation.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[2/3] h-full w-full items-center justify-center text-sm text-zinc-500">
                            Фото отсутствует
                        </div>
                    )}
                </div>

                <div className="flex flex-col justify-center rounded-3xl border border-zinc-800 bg-zinc-950 p-6 md:p-8">
                    <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                        {basicInformation.name}
                    </h1>

                    <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-300">
                        <span className="rounded-full bg-zinc-900 px-4 py-2">
                            {basicInformation.knownForDepartment || 'Department unknown'}
                        </span>
                        <span className="rounded-full bg-zinc-900 px-4 py-2">
                            Популярность: {basicInformation.popularity?.toFixed(1) ?? '—'}
                        </span>
                        <span className="rounded-full bg-zinc-900 px-4 py-2">
                            {basicInformation.deathday ? 'Дата смерти указана' : 'Активный профиль TMDB'}
                        </span>
                    </div>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-200">
                        {getKnownForLine(knownFor)}.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <InfoCard title="Birthday" value={formatPersonDate(basicInformation.birthday)} />
                        <InfoCard title="Place" value={basicInformation.placeOfBirth ?? '—'} />
                        <InfoCard title="Works" value={String(person.acting.length + person.crew.length)} />
                        <InfoCard
                            title="Known as"
                            value={basicInformation.alsoKnownAs.slice(0, 3).join(', ') || '—'}
                        />
                    </div>

                    {externalLinks.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-3">
                            {externalLinks.map((link) => (
                                <a
                                    key={link.title}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-red-500 hover:text-white"
                                >
                                    {link.title}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

type InfoCardProps = {
    title: string;
    value: string;
};

function InfoCard({ title, value }: InfoCardProps) {
    return (
        <div className="rounded-2xl bg-zinc-900 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{title}</p>
            <p className="mt-2 line-clamp-2 text-sm text-zinc-200">{value}</p>
        </div>
    );
}
