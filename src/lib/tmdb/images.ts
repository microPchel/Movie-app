// lib/tmdb/images.ts
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export function buildPosterUrl(path: string | null, size = 'w500') {
    if (!path) return null;
    return `${IMAGE_BASE}/${size}${path}`;
}

export function buildBackdropUrl(path: string | null, size = 'w1280') {
    if (!path) return null;
    return `${IMAGE_BASE}/${size}${path}`;
}

export function buildProfileUrl(path: string | null, size = 'w185') {
    if (!path) return null;
    return `${IMAGE_BASE}/${size}${path}`;
}