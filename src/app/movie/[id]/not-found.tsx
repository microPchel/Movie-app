import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white">
            <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center text-center">
                <p className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-200">
                    Movie not found
                </p>
                <h1 className="mt-6 text-4xl font-black tracking-tight md:text-6xl">
                    Фильм не найден
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-6 text-zinc-400">
                    Такого фильма нет в ответе API или данные временно недоступны. Вернись к списку фильмов и выбери другую карточку.
                </p>
                <Link
                    href="/movie"
                    className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                    К фильмам
                </Link>
            </section>
        </main>
    );
}
