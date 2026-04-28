import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from "@/components/header"
import MovieContent from '@/components/MovieContent';
import type { MovieFullDetails } from '@/lib/tmdb/types';

type MovieProps = {
    params: Promise<{ id: string }>;
};

async function getMovie(id: string): Promise<MovieFullDetails | null> {
    const response = await fetch(
        `http://localhost:3000/api/detailsMovie/${id}`,
        {
            cache: 'no-store',
        },
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}

export async function generateMetadata({ params }: MovieProps): Promise<Metadata> {
    const { id } = await params;
    const movie = await getMovie(id);

    if (!movie) {
        return {
            title: 'Фильм не найден',
            description: 'CineScope не смог найти фильм по указанному id.',
        };
    }

    return {
        title: movie.basicInformation.title,
        description: getMetaDescription(movie.basicInformation.overview),
    };
}

export default async function Movie({ params }: MovieProps) {
    const { id } = await params;
    const movie = await getMovie(id);

    if (!movie) {
        notFound();
    }

    return (
        <><Header />
            <MovieContent
            basicInformation={movie.basicInformation}
            cast={movie.cast}
            trailer={movie.trailer}
            images={movie.images}
            reccomendations={movie.recommendations}
            similar={movie.similar}
            reviews={movie.reviews}
            providers={movie.providers} /></>
    );
}

function getMetaDescription(value?: string | null) {
    if (!value) {
        return 'Фильм в CineScope: описание, актёры, трейлеры, отзывы и похожие фильмы.';
    }

    return value.length > 155 ? `${value.slice(0, 152)}...` : value;
}
