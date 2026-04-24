import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const quickLinks = [
    { label: "Packages", href: "#packages" },
    { label: "Deals", href: "#deals" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr_1fr]">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">TravelVista</p>
                        <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
                            World-class travel planning with exceptional support, tailored packages, and sustainable trip design for modern explorers.
                        </p>
                        <div className="mt-8 flex items-center gap-4 text-slate-300">
                            <a href="https://www.instagram.com" aria-label="Instagram" className="transition hover:text-white">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="https://www.facebook.com" aria-label="Facebook" className="transition hover:text-white">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="https://www.linkedin.com" aria-label="LinkedIn" className="transition hover:text-white">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Quick links</h3>
                        <ul className="mt-6 space-y-3 text-sm text-slate-400">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="transition hover:text-white">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Contact</h3>
                        <ul className="mt-6 space-y-4 text-sm text-slate-400">
                            <li className="flex items-center gap-3">
                                <MapPin className="h-4 w-4 text-brand" />
                                720 Horizon Drive, Suite 19
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-brand" />
                                <a href="tel:+1234567890" className="transition hover:text-white">
                                    +1 (234) 567-890
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-brand" />
                                <a href="mailto:hello@travelvista.com" className="transition hover:text-white">
                                    hello@travelvista.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
                    © 2026 TravelVista. Crafted for memorable journeys.
                </div>
            </div>
        </footer>
    );
}
