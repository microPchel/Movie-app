import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/header';
import TvCastSection from '@/components/tv/TvCastSection';
import TvEpisodeStatusSection from '@/components/tv/TvEpisodeStatusSection';
import TvMediaSection from '@/components/tv/TvMediaSection';
import TvSeasonExplorer from '@/components/tv/TvSeasonExplorer';
import TvShowHero from '@/components/tv/TvShowHero';
import type { TvFullDetails } from '@/lib/tmdb/types';

type TvShowProps = {
    params: Promise<{ id: string }>;
};

async function getTvShow(id: string): Promise<TvFullDetails | null> {
    const response = await fetch(
        `http://localhost:3000/api/detailsTvShow/${id}`,
        {
            cache: 'no-store',
        },
    );

    if (!response.ok) {
        return null;
    }

    return response.json();
}

export async function generateMetadata({ params }: TvShowProps): Promise<Metadata> {
    const { id } = await params;
    const tvShow = await getTvShow(id);

    if (!tvShow) {
        return {
            title: 'Сериал не найден',
            description: 'CineScope не смог найти сериал по указанному id.',
        };
    }

    return {
        title: tvShow.basicInformation.name,
        description: getMetaDescription(tvShow.basicInformation.overview),
    };
}

export default async function TvShow({ params }: TvShowProps) {
    const { id } = await params;
    const tvShow = await getTvShow(id);

    if (!tvShow) {
        notFound();
    }

    const seasons = tvShow.basicInformation.seasons.filter((season) => season.episode_count !== 0);
    const regularSeasons = seasons.filter((season) => season.season_number > 0);
    const visibleSeasons = regularSeasons.length > 0 ? regularSeasons : seasons;

    return (
        <>
        <Header />
        <main className="min-h-screen bg-black text-white">
            <TvShowHero tvShow={tvShow} />

            <TvSeasonExplorer
                seriesId={tvShow.basicInformation.id}
                seasons={visibleSeasons}
                initialSeason={tvShow.firstSeason}
            />

            <TvEpisodeStatusSection
                lastEpisode={tvShow.basicInformation.last_episode_to_air}
                nextEpisode={tvShow.basicInformation.next_episode_to_air}
                inProduction={tvShow.basicInformation.in_production}
                status={tvShow.basicInformation.status}
            />

            <TvCastSection cast={tvShow.cast} crew={tvShow.crew} />

            <TvMediaSection tvShow={tvShow} />
        </main>
        
        </>
        
    );
}

function getMetaDescription(value?: string | null) {
    if (!value) {
        return 'Сериал в CineScope: сезоны, эпизоды, актёры, трейлеры, рейтинги и рекомендации.';
    }

    return value.length > 155 ? `${value.slice(0, 152)}...` : value;
}
