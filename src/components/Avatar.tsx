export default function Avatar() {
    return (
        <button
            type="button"
            className="group flex items-center gap-3 rounded-full border border-zinc-800 bg-zinc-900/70 px-2 py-2 transition hover:border-zinc-700 hover:bg-zinc-800"
        >
            <img
                src="https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="User avatar"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-zinc-700 transition group-hover:ring-zinc-500"
            />
            <div className="hidden text-left sm:block">
                <p className="text-sm font-medium text-white">Profile</p>
                <p className="text-xs text-zinc-400">My account</p>
            </div>
        </button>
    );
}