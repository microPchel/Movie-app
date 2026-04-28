import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logotip.png";
import Avatar from "@/components/Avatar";
import Links from "@/components/links";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 text-white">
                <Link href="/main" className="flex shrink-0 items-center gap-3">
                    <Image
                        src={logo}
                        alt="CineScope logo"
                        width={44}
                        height={44}
                        className="rounded-xl object-cover"
                    />
                    <div className="leading-tight">
                        <p className="text-lg font-bold tracking-wide">CineScope</p>
                        <p className="text-xs text-zinc-400">Movies & TV</p>
                    </div>
                </Link>

                <div className="hidden flex-1 justify-center md:flex">
                    <Links />
                </div>
                <div className="flex shrink-0 items-center gap-3">
                    <Avatar />
                </div>
            </div>
        </header>
    );
}