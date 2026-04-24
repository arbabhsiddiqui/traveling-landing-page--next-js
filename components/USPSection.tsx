import { Clock3, DollarSign, Package, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: DollarSign,
        title: "Affordable pricing",
        description: "Transparent packages designed for every budget without compromising comfort.",
    },
    {
        icon: ShieldCheck,
        title: "Trusted travel guides",
        description: "Local experts available on every trip for enriched, safe experiences.",
    },
    {
        icon: Package,
        title: "Custom packages",
        description: "Tailor your itinerary with flexible stays, activities, and transport options.",
    },
    {
        icon: Clock3,
        title: "24/7 customer support",
        description: "Reliable assistance before departure and throughout your trip.",
    },
];

export default function USPSection() {
    return (
        <section aria-labelledby="usp-heading" className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-12">
            <div className="mb-10 flex flex-col gap-3 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand">Why travel with us</p>
                <h2 id="usp-heading" className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Designed for modern travelers who want more than just a trip.
                </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <article key={feature.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                                <Icon className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
