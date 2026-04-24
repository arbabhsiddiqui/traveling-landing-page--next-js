import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import type { Testimonial } from "@/types";

type TestimonialsSectionProps = {
    testimonials: Testimonial[];
};

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
    return (
        <section aria-labelledby="testimonials-heading">
            <div className="mb-12 flex flex-col gap-4">
                <SectionHeading
                    eyebrow="Customer stories"
                    title="Trusted by travelers from around the world."
                    description="Real reviews that highlight seamless planning, unforgettable experiences, and round-the-clock support."
                />
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                    <article key={testimonial.id} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
                        <div className="flex items-center gap-4">
                            <div className="relative h-14 w-14 overflow-hidden rounded-full bg-slate-100">
                                <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" />
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-slate-900">{testimonial.name}</p>
                                <p className="text-sm text-slate-500">{testimonial.role}</p>
                            </div>
                        </div>
                        <div className="mt-5 flex items-center gap-2 text-amber-500">
                            {Array.from({ length: 5 }, (_, index) => (
                                <Star key={index} className={index < Math.round(testimonial.rating) ? "h-4 w-4" : "h-4 w-4 text-slate-300"} />
                            ))}
                            <span className="text-sm font-semibold text-slate-600">{testimonial.rating.toFixed(1)}</span>
                        </div>
                        <p className="mt-5 text-slate-600 leading-7">“{testimonial.quote}”</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
