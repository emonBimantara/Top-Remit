import Link from "next/link";
import { History } from "lucide-react";

export default function Header() {
    return (
        <header className="border-b border-emerald-950/10 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
                <Link
                    href="/calculator"
                    className="text-xl font-black tracking-tight text-emerald-700"
                >
                    topRemit
                </Link>
                <Link
                    href="/history"
                    className="flex min-h-11 items-center gap-2 px-2 text-sm font-bold text-emerald-800 hover:text-emerald-950"
                >
                    <History size={18} /> History
                </Link>
            </div>
        </header>
    )
}