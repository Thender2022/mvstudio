import type { Metadata } from "next";
import Link from "next/link";
import ServiceDetails from "@/components/ServiceDetails";
import Pricing from "@/components/Pricing";
import CarePlans from "@/components/CarePlans";
import FAQ from "@/components/FAQ";
import ConsultationCTA from "@/components/ConsultationCTA";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore Mila V. Studio's web design, development, business integrations, and ongoing digital support. Website projects starting at $500.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Services introduction */}
      <section className="bg-bone px-6 pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3rem,6vw,5rem)] md:px-10">
        <div className="mx-auto max-w-295">
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Services & Pricing
          </p>

          <h1 className="mb-6 max-w-[24ch] text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Digital solutions.
            <br />
            Real business needs.
          </h1>

          <p className="mb-8 max-w-[65ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-stone">
            Whether you need a professional website, connected
            business systems, or ongoing digital support, we
            recommend solutions based on how your business works
            and where you want it to go.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center gap-3 rounded-quiet bg-gold px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone"
            >
              Book a Consultation

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>

            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-quiet border border-espresso/20 px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5"
            >
              Explore Pricing ↓
            </a>
          </div>
        </div>
      </section>

      {/* Detailed service capabilities */}
      <ServiceDetails />

      {/* Website development packages */}
      <Pricing />

      {/* Optional monthly support plans */}
      <CarePlans />

      {/* Frequently asked questions */}
      <FAQ />

      {/* Final consultation invitation */}
      <ConsultationCTA />
    </main>
  );
}