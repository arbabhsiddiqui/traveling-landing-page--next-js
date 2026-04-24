import SectionHeading from "@/components/SectionHeading";
import PackageCard from "@/components/PackageCard";
import type { TravelPackage } from "@/types";

type PackagesSectionProps = {
    packages: TravelPackage[];
};

export default function PackagesSection({ packages }: PackagesSectionProps) {
    return (
        <section aria-labelledby="packages-heading">
            <div className="mb-12 flex flex-col gap-4">
                <SectionHeading
                    eyebrow="Popular packages"
                    title="Handpicked trips for every type of traveler."
                    description="Browse our top destinations with flexible durations, competitive pricing, and trusted local experiences."
                />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
                {packages.map((travelPackage) => (
                    <PackageCard key={travelPackage.id} travelPackage={travelPackage} />
                ))}
            </div>
        </section>
    );
}
