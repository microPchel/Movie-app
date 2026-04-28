'use client';

import { useMemo, useState } from 'react';
import MediaCardOnlyPicture from '@/components/Cards/MediaCardOnlyPicture';
import type { MediaCard as MediaCardItem } from '@/lib/tmdb/types';

type MediaCircularCarouselProps = {
    items: MediaCardItem[];
};

function getSafeIndex(index: number, length: number) {
    return ((index % length) + length) % length;
}

export default function MediaCircularCarousel({
    items,
}: MediaCircularCarouselProps) {
    const [centerIndex, setCenterIndex] = useState(0);

    const visibleItems = useMemo(() => {
        if (items.length === 0) {
            return [];
        }

        return Array.from({ length: 7 }, (_, i) => {
            const relativeOffset = i - 3;
            const itemIndex = getSafeIndex(centerIndex + relativeOffset, items.length);

            return {
                item: items[itemIndex],
                slotIndex: i,
                offset: relativeOffset,
            };
        });
    }, [centerIndex, items]);

    function handlePrev() {
        setCenterIndex((prev) => getSafeIndex(prev - 1, items.length));
    }

    function handleNext() {
        setCenterIndex((prev) => getSafeIndex(prev + 1, items.length));
    }

    if (items.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full py-2">
            <button
                type="button"
                onClick={handlePrev}
                aria-label="Показать предыдущие карточки"
                className="absolute left-0 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-2xl text-white transition hover:border-zinc-500 hover:bg-zinc-800"
            >
                ‹
            </button>

            <div className="relative mx-auto h-[720px] max-w-7xl overflow-hidden">
                {visibleItems.map(({ item, slotIndex, offset }) => {
                    const isCenter = slotIndex === 3;

                    const translateX = offset * 150; 
                    const scale = isCenter ? 1.12 : offset === -1 || offset === 1 ? 0.95 : 0.82;
                    const opacity = isCenter ? 1 : offset === -1 || offset === 1 ? 0.8 : 0.45;
                    const zIndex = isCenter ? 30 : 20 - Math.abs(offset);

                    return (
                        <div
                            key={`${item.mediaType}-${item.id}-${slotIndex}`}
                            className="absolute left-1/2 top-1/2 w-[170px] -translate-y-1/2 md:w-[200px] lg:w-[220px]"
                            style={{
                                zIndex,
                                transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale})`,
                                opacity,
                                transition:
                                    'transform 1800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1800ms ease',
                            }}
                        >
                            <MediaCardOnlyPicture item={item} />
                        </div>
                    );
                })}
            </div>

            <button
                type="button"
                onClick={handleNext}
                aria-label="Показать следующие карточки"
                className="absolute right-0 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-2xl text-white transition hover:border-zinc-500 hover:bg-zinc-800"
            >
                ›
            </button>
        </div>
    );
}