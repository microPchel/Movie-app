import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import ActorBiographySection from '@/components/actor/ActorBiographySection';
import ActorFilmographySection from '@/components/actor/ActorFilmographySection';
import ActorGallerySection from '@/components/actor/ActorGallerySection';
import ActorHero from '@/components/actor/ActorHero';
import ActorKnownForSection from '@/components/actor/ActorKnownForSection';
import type { PersonFullDetails } from '@/lib/tmdb/types';
import { getExternalLinks, getUniqueCredits } from '@/components/actor/ActorPageUtils';

type ActorPageProps = {
    params: Promise<{ id: string }>;
};

async function getPerson(id: string): Promise<PersonFullDetails | null> {
    const response = await fetch(
        `http://localhost:3000/api/detailsActors/${id}`,
        {
            cache: 'no-store',
        },
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}

export async function generateMetadata({ params }: ActorPageProps): Promise<Metadata> {
    const { id } = await params;
    const person = await getPerson(id);

    if (!person) {
        return {
            title: 'Актёр не найден',
            description: 'CineScope не смог найти актёра по указанному id.',
        };
    }

    return {
        title: person.basicInformation.name,
        description: getMetaDescription(person.basicInformation.biography, person.basicInformation.name),
    };
}

export default async function ActorPage({ params }: ActorPageProps) {
    const { id } = await params;
    const person = await getPerson(id);

    if (!person) {
        notFound();
    }

    const knownFor = getUniqueCredits(person.knownFor).slice(0, 6);
    const acting = getUniqueCredits(person.acting).slice(0, 18);
    const crew = getUniqueCredits(person.crew).slice(0, 12);
    const gallery = person.images.filter((image) => image.file_path).slice(0, 6);
    const externalLinks = getExternalLinks(person);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-black text-white">
                <ActorHero
                    person={person}
                    knownFor={knownFor}
                    externalLinks={externalLinks}
                />

                <ActorKnownForSection items={knownFor} />

                <section className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[1.4fr_0.8fr]">
                    <ActorBiographySection person={person.basicInformation} />

                    <ActorGallerySection
                        name={person.basicInformation.name}
                        images={gallery}
                    />
                </section>

                <ActorFilmographySection
                    label="Filmography"
                    title="Актёрские работы"
                    items={acting}
                    emptyText="Актёрские работы не найдены."
                />

                {crew.length > 0 && (
                    <ActorFilmographySection
                        label="Crew"
                        title="Работы вне актёрского состава"
                        items={crew}
                        emptyText="Crew-работы не найдены."
                        className="pb-16"
                    />
                )}
            </main>
        </>
        
    );
}

function getMetaDescription(value: string, name: string) {
    if (!value) {
        return `${name} в CineScope: биография, известные фильмы, сериалы, галерея и фильмография.`;
    }

    return value.length > 155 ? `${value.slice(0, 152)}...` : value;
}
