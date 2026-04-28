import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { WatchlistProvider } from '@/features/watchlist/WatchlistContext';
import './globals.css';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: {
        default: 'CineScope',
        template: '%s — CineScope',
    },
    description: 'CineScope — приложение для поиска фильмов, сериалов, актёров и личного watchlist.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="ru"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <WatchlistProvider>{children}</WatchlistProvider>
            </body>
        </html>
    );
}
