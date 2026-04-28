export default function Loading() {
    return (
        <main className="min-h-screen bg-black px-6 py-10 text-white">
            <section className="mx-auto max-w-7xl animate-pulse">
                <div className="h-56 rounded-[2rem] bg-zinc-900" />
                <div className="mt-8 grid gap-5">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="h-52 rounded-3xl bg-zinc-900" />
                    ))}
                </div>
            </section>
        </main>
    );
}
