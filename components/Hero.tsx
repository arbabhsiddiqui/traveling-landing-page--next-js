import Image from "next/image";
import Button from "@/components/Button";

export default function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-slate-950 pt-20 text-white">
            <div className="absolute inset-0 opacity-90">
                <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
                    alt="Ocean travel destination"
                    fill
                    className="object-cover"
                    priority
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-slate-950/85" />
            <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 md:px-8">
                <div className="max-w-3xl">
                    <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-brand">
                        Explore curated travel packages
                    </span>
                    <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                        Discover unforgettable journeys with personalized travel planning.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
                        Find affordable packages, trusted guides, and 24/7 support tailored for every traveler.
                    </p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <Button variant="primary" as="a" href="#packages" className="w-full sm:w-auto">
                            Explore Packages
                        </Button>
                        <Button variant="secondary" as="a" href="#contact" className="w-full sm:w-auto">
                            Talk to a Specialist
                        </Button>
                    </div>
                </div>
                <div className="mt-16 grid gap-5 sm:grid-cols-3">
                    {[
                        { label: "Flexible itineraries", value: "Custom travel plans" },
                        { label: "Local experts", value: "Certified guides" },
                        { label: "Easy booking", value: "Fast reservation flow" },
                    ].map((item) => (
                        <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-300">{item.label}</p>
                            <p className="mt-4 text-xl font-semibold text-white">{item.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
