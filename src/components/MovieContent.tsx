"use client";

import { useState } from "react";
import MediaCard from "@/components/Cards/MediaCard";
import ActorCard from "@/components/actor/ActorCard";
import ToggleButton from "@/components/ToggleButton";
import WatchlistButton from "@/components/watchlist/WatchlistButton";

import type {
    MediaCard as MediaCardItem,
    MovieCastItem,
    MovieDetailsView,
    MovieReview,
    MovieSimilar,
    MovieVideo,
    TmdbMovieCredits,
    TmdbMovieDetails,
    TmdbMovieReviews,
    TmdbMovieSimilarResponse,
    TmdbMovieVideos,
} from "@/lib/tmdb/types";

type MovieContentProps = {
    basicInformation: MovieDetailsView | TmdbMovieDetails;
    cast: MovieCastItem[] | TmdbMovieCredits;
    trailer: MovieVideo[] | TmdbMovieVideos;
    images: unknown;
    reccomendations: unknown;
    similar: MediaCardItem[] | MovieSimilar[] | TmdbMovieSimilarResponse;
    reviews: MovieReview[] | TmdbMovieReviews;
    providers: unknown;
};

type TabValue = "overview" | "cast" | "trailer" | "reviews" | "similar";

type SimilarMovieItem = MovieSimilar | TmdbMovieSimilarResponse["results"][number] | MediaCardItem;
type CastItem = MovieCastItem | TmdbMovieCredits["cast"][number];
type VideoItem = MovieVideo | TmdbMovieVideos["results"][number];
type ReviewItem = MovieReview | TmdbMovieReviews["results"][number];


function mapMovieToWatchlistItem(movie: MovieDetailsView | TmdbMovieDetails) {
    return {
        id: movie.id,
        mediaType: "movie" as const,
        title: movie.title,
        posterUrl: getMoviePosterUrl(movie),
        year: "year" in movie ? movie.year : getYear(movie.release_date),
        rating: getMovieRating(movie),
    };
}

function getCastItems(cast: MovieContentProps["cast"]): CastItem[] {
    return Array.isArray(cast) ? cast : cast.cast;
}

function getTrailerItems(trailer: MovieContentProps["trailer"]): VideoItem[] {
    return Array.isArray(trailer) ? trailer : trailer.results;
}

function getReviewItems(reviews: MovieContentProps["reviews"]): ReviewItem[] {
    return Array.isArray(reviews) ? reviews : reviews.results;
}

function getSimilarItems(similar: MovieContentProps["similar"]): SimilarMovieItem[] {
    return Array.isArray(similar) ? similar : similar.results;
}

function getMainTrailer(trailers: VideoItem[]) {
    return (
        trailers.find((video) => video.site === "YouTube" && video.type === "Trailer") ??
        trailers.find((video) => video.site === "YouTube") ??
        null
    );
}

function mapSimilarMovieToMediaCard(movie: SimilarMovieItem): MediaCardItem {
    if ("mediaType" in movie) {
        return movie;
    }

    return {
        id: movie.id,
        mediaType: "movie",
        title: movie.title,
        posterUrl: getImageUrl(movie.poster_path, "poster"),
        overview: movie.overview ?? "",
        year: getYear(movie.release_date),
        rating: movie.vote_average ?? null,
    };
}

function getMoviePosterUrl(movie: MovieDetailsView | TmdbMovieDetails) {
    if ("posterUrl" in movie && movie.posterUrl) {
        return getImageUrl(movie.posterUrl, "poster");
    }

    if ("poster_path" in movie) {
        return getImageUrl(movie.poster_path, "poster");
    }

    return null;
}

function getMovieReleaseDate(movie: MovieDetailsView | TmdbMovieDetails) {
    return "release_date" in movie ? movie.release_date : null;
}

function getMovieRating(movie: MovieDetailsView | TmdbMovieDetails) {
    return "rating" in movie ? movie.rating : movie.vote_average ?? null;
}

function getMovieVoteCount(movie: MovieDetailsView | TmdbMovieDetails) {
    return "vote_count" in movie ? movie.vote_count : null;
}

function getImageUrl(path: string | null | undefined, type: "poster" | "profile") {
    if (!path) {
        return null;
    }

    if (path.startsWith("http")) {
        return path;
    }

    const size = type === "poster" ? "w500" : "w300";
    return `https://image.tmdb.org/t/p/${size}${path}`;
}

function getYear(date?: string | null) {
    return date ? date.slice(0, 4) : null;
}

function formatNumber(value?: number | null) {
    return value == null ? "—" : String(value);
}

function formatRuntime(value?: number | null) {
    return value == null ? "—" : `${value} min`;
}

type InfoCardProps = {
    title: string;
    value: string;
};

function InfoCard({ title, value }: InfoCardProps) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm text-zinc-500">{title}</p>
            <p className="mt-2 text-lg font-bold text-white">{value}</p>
        </div>
    );
}

type EmptyStateProps = {
    text: string;
};

function EmptyState({ text }: EmptyStateProps) {
    return (
        <div className="mt-5 rounded-2xl bg-zinc-900 p-5 text-sm text-zinc-400">
            {text}
        </div>
    );
}

export default function MovieContent({
    basicInformation,
    cast,
    trailer,
    similar,
    reviews,
}: MovieContentProps) {
    const [tab, setTab] = useState<TabValue>("overview");

    const castItems = getCastItems(cast);
    const trailerItems = getTrailerItems(trailer);
    const reviewItems = getReviewItems(reviews);
    const similarCards = getSimilarItems(similar).map(mapSimilarMovieToMediaCard);
    const mainTrailer = getMainTrailer(trailerItems);
    const watchlistItem = mapMovieToWatchlistItem(basicInformation);

    return (
        <main className="min-h-screen bg-black text-white">
            <section className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-[320px_1fr]">
                    <div className="overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl shadow-black/40">
                        {getMoviePosterUrl(basicInformation) ? (
                            <img
                                src={getMoviePosterUrl(basicInformation) ?? ""}
                                alt={basicInformation.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex aspect-[2/3] h-full w-full items-center justify-center text-sm text-zinc-500">
                                Poster not found
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col justify-center">
                        <h1 className="text-5xl font-black tracking-tight">
                            {basicInformation.title}
                        </h1>

                        <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-300">
                            {basicInformation.overview || "Описание фильма пока не добавлено."}
                        </p>

                        <WatchlistButton item={watchlistItem} className="mt-7" />

                        <div className="mt-8">
                            <ToggleButton
                                activeValue={tab}
                                onChange={(value) => setTab(value as TabValue)}
                                options={[
                                    { label: "Overview", value: "overview" },
                                    { label: "Cast", value: "cast" },
                                    { label: "Trailer", value: "trailer" },
                                    { label: "Reviews", value: "reviews" },
                                    { label: "Similar", value: "similar" },
                                ]}
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6">
                    {tab === "overview" && (
                        <div>
                            <h2 className="text-2xl font-bold">Описание</h2>

                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <InfoCard
                                    title="Release date"
                                    value={getMovieReleaseDate(basicInformation) ?? "—"}
                                />

                                <InfoCard
                                    title="Rating"
                                    value={formatNumber(getMovieRating(basicInformation))}
                                />

                                <InfoCard
                                    title="Votes"
                                    value={formatNumber(getMovieVoteCount(basicInformation))}
                                />

                                <InfoCard
                                    title="Runtime"
                                    value={formatRuntime(basicInformation.runtime)}
                                />
                            </div>
                        </div>
                    )}

                    {tab === "cast" && (
                        <div>
                            <h2 className="text-2xl font-bold">Актерский состав</h2>

                            {castItems.length > 0 ? (
                                <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                                    {castItems.slice(0, 12).map((actor) => (
                                        <ActorCard
                                            key={`${actor.id}-${actor.character ?? "actor"}`}
                                            actor={actor}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <EmptyState text="Cast not found" />
                            )}
                        </div>
                    )}

                    {tab === "trailer" && (
                        <div>
                            <h2 className="text-2xl font-bold">Трейлер</h2>

                            <div className="mt-5 aspect-video overflow-hidden rounded-2xl bg-zinc-900">
                                {mainTrailer ? (
                                    <iframe
                                        className="h-full w-full"
                                        src={`https://www.youtube.com/embed/${mainTrailer.key}`}
                                        title={mainTrailer.name}
                                        allowFullScreen
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-zinc-500">
                                        Trailer not found
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {tab === "reviews" && (
                        <div>
                            <h2 className="text-2xl font-bold">Отзывы</h2>

                            {reviewItems.length > 0 ? (
                                <div className="mt-5 space-y-4">
                                    {reviewItems.slice(0, 4).map((review) => (
                                        <article
                                            key={review.id}
                                            className="rounded-2xl bg-zinc-900 p-5"
                                        >
                                            <h3 className="font-bold">
                                                {review.author}
                                            </h3>

                                            <p className="mt-3 line-clamp-5 text-sm leading-6 text-zinc-300">
                                                {review.content}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <EmptyState text="Reviews not found" />
                            )}
                        </div>
                    )}

                    {tab === "similar" && (
                        <div>
                            <h2 className="text-2xl font-bold">Похожие фильмы</h2>

                            {similarCards.length > 0 ? (
                                <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
                                    {similarCards.slice(0, 12).map((item) => (
                                        <MediaCard
                                            key={`${item.mediaType}-${item.id}`}
                                            item={item}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <EmptyState text="Similar movies not found" />
                            )}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}

