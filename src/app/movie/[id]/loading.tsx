export default function Loading() {
    return <DetailLoading label="Movie details" />;
}

function DetailLoading({ label }: { label: string }) {
    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white">
            <section className="mx-auto max-w-7xl animate-pulse">
                <div className="grid gap-8 md:grid-cols-[320px_1fr]">
                    <div className="aspect-[2/3] rounded-3xl bg-zinc-900" />
                    <div className="flex flex-col justify-center">
                        <div className="h-4 w-44 rounded-full bg-red-500/30" />
                        <div className="mt-5 h-14 w-3/4 rounded-2xl bg-zinc-900" />
                        <div className="mt-5 space-y-3">
                            <div className="h-4 w-full rounded-full bg-zinc-900" />
                            <div className="h-4 w-11/12 rounded-full bg-zinc-900" />
                            <div className="h-4 w-8/12 rounded-full bg-zinc-900" />
                        </div>
                        <div className="mt-7 h-12 w-56 rounded-full bg-zinc-900" />
                    </div>
                </div>

                <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950/80 p-6">
                    <div className="h-7 w-48 rounded-xl bg-zinc-900" />
                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div key={index} className="h-28 rounded-2xl bg-zinc-900" />
                        ))}
                    </div>
                </div>

                <span className="sr-only">Loading {label}</span>
            </section>
        </main>
    );
}
