import type { PersonImage } from '@/lib/tmdb/types';

type ActorGallerySectionProps = {
    name: string;
    images: PersonImage[];
};

export default function ActorGallerySection({ name, images }: ActorGallerySectionProps) {
    return (
        <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-red-500">
                Фото
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
                {images.length > 0 ? (
                    images.map((image) => (
                        <div
                            key={image.file_path}
                            className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900"
                        >
                            <img
                                src={image.file_path ?? ''}
                                alt={name}
                                className="aspect-[2/3] h-full w-full object-cover"
                            />
                        </div>
                    ))
                ) : (
                    <div className="col-span-3 rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-zinc-400">
                        Фото не найдены.
                    </div>
                )}
            </div>
        </div>
    );
}
