export default function Loading() {
    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white">
            <section className="mx-auto max-w-7xl animate-pulse">
                <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
                    <div className="aspect-[2/3] rounded-3xl bg-zinc-900" />
                    <div className="flex flex-col justify-center">
                        <div className="h-4 w-40 rounded-full bg-red-500/30" />
                        <div className="mt-5 h-16 w-2/3 rounded-2xl bg-zinc-900" />
                        <div className="mt-5 space-y-3">
                            <div className="h-4 w-full rounded-full bg-zinc-900" />
                            <div className="h-4 w-10/12 rounded-full bg-zinc-900" />
                            <div className="h-4 w-7/12 rounded-full bg-zinc-900" />
                        </div>
                    </div>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="h-72 rounded-3xl bg-zinc-900" />
                    ))}
                </div>
            </section>
        </main>
    );
}
