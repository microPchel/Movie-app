import { tmdbFetch } from "@/lib/tmdb/client"
import { getRatedMovies } from "@/lib/tmdb/endpoints"
import { mapMovieCard } from "@/lib/tmdb/mappers"
import type { TmdbMovieListItem } from "@/lib/tmdb/types"

type TmdbListResponce<T> = {
    results: T[];
}

export async function GET() {
    try {
        const reqs = getRatedMovies();
        const topRated = await tmdbFetch<TmdbListResponce<TmdbMovieListItem>>(reqs.topRated.path);

        return Response.json({
            topRated: (topRated.results || []).map(mapMovieCard)
        });
    } catch {
        return Response.json(
            { message: "Failed to load topRatedMovie data" },
            { status: 500 }
        );
    }
}
