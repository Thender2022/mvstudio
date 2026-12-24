"use client";

import Image from "next/image";
import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

export default function Work() {
  const headerRef = useReveal<HTMLElement>();
  const projectRef = useReveal<HTMLElement>({ delay: 100 });

  return (
    <section
      id="work"
      className="bg-bone-soft px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div className="mx-auto max-w-295">
        {/* Section introduction */}
        <header
          ref={headerRef}
          className="reveal mb-10"
        >
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Selected Work
          </p>

          <h2 className="mb-5 max-w-[24ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Different businesses.
            <br />
            Purposeful solutions.
          </h2>

          <p className="max-w-[65ch] text-[1.05rem] leading-relaxed text-stone">
            Every project brings a different challenge. Explore
            how we bring design and technology together to build
            solutions around real business needs.
          </p>
        </header>

        {/* Featured project */}
        <article
          ref={projectRef}
          className="reveal grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12"
        >
          {/* Project preview */}
          <Link
            href="/work#fawkyumean"
            aria-label="Explore the FAWKYUMEAN project"
            className="group block overflow-hidden rounded-quiet border border-espresso/10 bg-bone transition-colors duration-300 hover:border-gold"
          >
            <div className="relative aspect-[2/1] overflow-hidden">
              <Image
                src="/images/projects/fym.webp"
                alt="FAWKYUMEAN independent skateboard clothing e-commerce storefront"
                fill
                sizes="(max-width: 1023px) 100vw, 60vw"
                className="object-cover object-top transition-transform duration-500 ease-quiet group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          {/* Project details */}
          <div>
            <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-stone">
              Skateboarding & Apparel
            </p>

            <h3 className="mb-5 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em]">
              FAWKYUMEAN
            </h3>

            <p className="mb-4 max-w-[48ch] text-[1rem] leading-relaxed text-stone">
              A tailored e-commerce storefront built for an
              independent skateboard clothing company.
            </p>

            <p className="mb-6 max-w-[48ch] text-[1rem] leading-relaxed text-stone">
              Combining a distinctive brand experience with the
              flexibility of a custom storefront powered by Shopify.
            </p>

            {/* Technical capabilities */}
            <div className="mb-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-espresso/10 pt-4">
              <span className="flex items-center gap-2 text-xs font-medium text-espresso">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
                Custom Development
              </span>

              <span className="text-xs text-stone">
                Headless Shopify
              </span>

              <span className="text-xs text-stone">
                E-commerce
              </span>
            </div>

            {/* Project details link */}
            <Link
              href="/work#fawkyumean"
              className="group inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
            >
              Explore the project

              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-quiet group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </article>

        {/* Portfolio CTA */}
        <div className="mt-10 flex justify-start border-t border-espresso/10 pt-6 sm:justify-end">
          <Link
            href="/work"
            className="group inline-flex items-center justify-center gap-3 rounded-quiet border border-espresso/20 px-6 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5"
          >
            View All Work

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}