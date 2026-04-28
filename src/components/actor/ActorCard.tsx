import Link from 'next/link';

export type ActorCardItem = {
    id: number;
    name: string;
    profileUrl?: string | null;
    profile_path?: string | null;
    character?: string | null;
    knownForDepartment?: string | null;
};

type ActorCardProps = {
    actor: ActorCardItem;
    subtitle?: string;
    className?: string;
};

export default function ActorCard({ actor, subtitle, className = '' }: ActorCardProps) {
    const profileUrl = getActorProfileUrl(actor);
    const description = subtitle ?? actor.character ?? actor.knownForDepartment ?? '—';

    return (
        <Link
            href={`/actor/${actor.id}`}
            className={`block rounded-2xl bg-zinc-900 p-3 transition hover:-translate-y-1 hover:bg-zinc-800 ${className}`}
        >
            {profileUrl ? (
                <img
                    src={profileUrl}
                    alt={actor.name}
                    className="aspect-[2/3] w-full rounded-xl bg-zinc-800 object-cover"
                />
            ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center rounded-xl bg-zinc-800 text-xs text-zinc-500">
                    Нет фото
                </div>
            )}

            <h3 className="mt-3 line-clamp-2 text-sm font-bold text-white">
                {actor.name}
            </h3>

            <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                {description}
            </p>
        </Link>
    );
}

function getActorProfileUrl(actor: ActorCardItem) {
    if (actor.profileUrl) {
        return actor.profileUrl;
    }

    return getImageUrl(actor.profile_path, 'profile');
}

function getImageUrl(path: string | null | undefined, type: 'profile') {
    if (!path) {
        return null;
    }

    if (path.startsWith('http')) {
        return path;
    }

    const size = type === 'profile' ? 'w300' : 'w500';
    return `https://image.tmdb.org/t/p/${size}${path}`;
}
