const BASE_URL = 'https://api.themoviedb.org/3';

export async function tmdbFetch<T>(
    path: string,
    params?: Record<string, string | number | boolean | undefined>
): Promise<T> {
    const token = process.env.TMDB_BEARER_TOKEN;

    if (!token) {
        throw new Error('TMDB_BEARER_TOKEN is missing');
    }

    const url = new URL(`${BASE_URL}${path}`);

    if (params) {
        for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== '') {
                url.searchParams.set(key, String(value));
            }
        }
    }

    const response = await fetch(url.toString(), {
        headers: {
            Authorization: `Bearer ${token}`,
            accept: 'application/json',
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`TMDB request failed: ${response.status}. ${text}`);
    }

    return response.json();
}