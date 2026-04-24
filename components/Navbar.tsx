"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Globe } from "lucide-react";

const navItems = [
    { label: "Packages", href: "#packages" },
    { label: "Deals", href: "#deals" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
                <Link href="#home" className="inline-flex items-center gap-3 text-lg font-semibold text-slate-900">
                    <Globe className="h-7 w-7 text-brand" aria-hidden="true" />
                    TravelVista
                </Link>
                <nav className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <button
                    type="button"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-slate-900 md:hidden"
                    onClick={() => setMenuOpen((current) => !current)}
                >
                    {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>
            {menuOpen ? (
                <div className="border-t border-slate-200 bg-white px-6 pb-6 md:hidden">
                    <div className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            ) : null}
        </header>
    );
}
