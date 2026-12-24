import type { Metadata } from "next";
import Link from "next/link";
import Portfolio from "@/components/Portfolio";
import ConsultationCTA from "@/components/ConsultationCTA";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore selected projects from Mila V. Studio, including custom e-commerce development, Shopify storefronts, Squarespace websites, and business-focused digital solutions.",
};

export default function WorkPage() {
  return (
    <main>
      {/* Portfolio introduction */}
      <section className="bg-bone px-6 pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3rem,6vw,5rem)] md:px-10">
        <div className="mx-auto max-w-295">
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Our Work
          </p>

          <h1 className="mb-6 max-w-[26ch] text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Different businesses.
            <br />
            Purposeful solutions.
          </h1>

          <p className="mb-8 max-w-[65ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-stone">
            A selection of projects combining thoughtful design,
            practical technology, and a clear understanding of
            business needs. Different challenges, different
            approaches, and solutions built with purpose.
          </p>

          {/* Portfolio navigation */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 rounded-quiet bg-gold px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone"
            >
              Explore Projects

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-quiet border border-espresso/20 px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Project case studies */}
      <Portfolio />

      {/* Final consultation invitation */}
      <ConsultationCTA
        title="Let's build something for your business."
        description="Every business has its own challenges and opportunities. Let's explore what thoughtful design and practical technology can do for yours."
      />
    </main>
  );
}