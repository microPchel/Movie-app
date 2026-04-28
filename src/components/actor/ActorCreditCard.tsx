import MediaCard from '@/components/Cards/MediaCard';
import type { PersonMediaCredit } from '@/lib/tmdb/types';
import { getMediaTypeLabel, mapPersonCreditToMediaCard } from './ActorPageUtils';

type ActorCreditCardProps = {
    item: PersonMediaCredit;
};

export default function ActorCreditCard({ item }: ActorCreditCardProps) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950">
            <MediaCard item={mapPersonCreditToMediaCard(item)} />

            <div className="border-t border-zinc-800 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    {getMediaTypeLabel(item.mediaType)}
                </p>

                <p className="mt-1 line-clamp-2 text-sm text-zinc-300">
                    {item.roleLabel || item.department || 'Роль не указана'}
                </p>
            </div>
        </div>
    );
}
