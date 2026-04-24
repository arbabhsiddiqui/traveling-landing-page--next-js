import Image from "next/image";
import { Star } from "lucide-react";
import type { TravelPackage } from "@/types";
import { formatRating } from "@/utils/format";

type PackageCardProps = {
    travelPackage: TravelPackage;
};

export default function PackageCard({ travelPackage }: PackageCardProps) {
    return (
        <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-64 overflow-hidden bg-slate-100">
                <Image src={travelPackage.image} alt={travelPackage.title} fill className="object-cover" />
            </div>
            <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">{travelPackage.duration}</p>
                    <p className="text-lg font-semibold text-slate-900">{travelPackage.price}</p>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-slate-900">{travelPackage.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{travelPackage.location}</p>
                </div>
                <p className="text-sm leading-6 text-slate-600">{travelPackage.description}</p>
                <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
                        <Star className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        {formatRating(travelPackage.rating)}
                    </span>
                    <a href="#contact" className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-light">
                        Book now
                    </a>
                </div>
            </div>
        </article>
    );
}
