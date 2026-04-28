import type { Metadata } from 'next';

import Header from '@/components/header';
import WatchlistPageClient from '@/components/watchlist/WatchlistPageClient';

export const metadata: Metadata = {
    title: 'Watchlist',
    description: 'Личная зона CineScope с сохранёнными фильмами и сериалами, статусами и заметками.',
};

export default function WatchlistPage() {
    return (
        <>
            <Header />
            <WatchlistPageClient />
        </>
    );
}
