import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import USPSection from "@/components/USPSection";
import PackagesSection from "@/components/PackagesSection";
import DealsSection from "@/components/DealsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { packages } from "@/data/packages";
import { deals } from "@/data/deals";
import { testimonials } from "@/data/testimonials";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:px-8">
          <USPSection />
        </section>
        <section id="packages" className="mx-auto max-w-7xl px-6 pb-20 md:px-8">
          <PackagesSection packages={packages} />
        </section>
        <section id="deals" className="mx-auto max-w-7xl px-6 pb-20 md:px-8">
          <DealsSection deals={deals} />
        </section>
        <section id="testimonials" className="mx-auto max-w-7xl px-6 pb-20 md:px-8">
          <TestimonialsSection testimonials={testimonials} />
        </section>
        <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 md:px-8">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
}
