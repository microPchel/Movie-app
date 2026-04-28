import Link from "next/link";

const navLinks = [
    { href: "/main", label: "Main" },
    { href: "/watchlist", label: "Watchlist" },
    { href: "/discover", label: "Discover" },
];

export default function Links() {
    return (
        <nav className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 p-2">
            {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    );
}