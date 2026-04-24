import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import type { Deal } from "@/types";

type DealsSectionProps = {
    deals: Deal[];
};

export default function DealsSection({ deals }: DealsSectionProps) {
    return (
        <section aria-labelledby="deals-heading">
            <div className="mb-12 flex flex-col gap-4">
                <SectionHeading
                    eyebrow="Best deals"
                    title="Flash offers to book your next unforgettable adventure."
                    description="Act fast and lock in exclusive savings on premium travel packages with added urgency and value."
                />
            </div>
            <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
                <article className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-soft">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand">Featured offer</p>
                    <h3 className="mt-6 text-3xl font-semibold tracking-tight">Summer escapes with unbeatable savings.</h3>
                    <p className="mt-4 max-w-xl text-slate-300 leading-7">
                        Enjoy limited-time discounts on top destinations, including VIP upgrades, guided tours, and tailored stays.
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {deals.map((deal) => (
                            <div key={deal.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                                <div className="flex items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-brand">
                                    <span>{deal.discount}</span>
                                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">{deal.badge}</span>
                                </div>
                                <h4 className="mt-5 text-xl font-semibold text-white">{deal.title}</h4>
                                <p className="mt-3 text-sm leading-6 text-slate-300">{deal.description}</p>
                                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">{deal.expires}</p>
                            </div>
                        ))}
                    </div>
                    <a href="#contact" className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-light">
                        Claim offer
                    </a>
                </article>
                <div className="grid gap-6 sm:grid-cols-2">
                    {deals.map((deal) => (
                        <article key={deal.id} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
                            <div className="relative h-48 bg-slate-100">
                                <Image src={deal.image} alt={deal.title} fill className="object-cover" />
                            </div>
                            <div className="space-y-4 p-6">
                                <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                                    {deal.badge}
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold text-slate-900">{deal.title}</h4>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{deal.description}</p>
                                </div>
                                <div className="flex items-center justify-between text-sm text-slate-500">
                                    <span>Ends soon</span>
                                    <span className="rounded-full bg-slate-100 px-3 py-1">{deal.expires}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
