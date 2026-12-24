"use client";

import Image from "next/image";
import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

export default function Hero() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="top"
      className="reveal px-6 pb-[clamp(3rem,8vw,6rem)] pt-[clamp(2.5rem,6vw,5rem)] md:px-10"
    >
      <div className="mx-auto max-w-295">
        {/* Hero introduction */}
        <p className="mb-3 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80 sm:mb-5">
          <span
            aria-hidden="true"
            className="h-px w-8 shrink-0 bg-gold"
          />

          Independent Digital Development Studio
        </p>

        <h1 className="mb-6 max-w-full text-balance text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.025em] lg:text-wrap">
          Digital solutions built around
          <br className="hidden lg:block" />
          {" "}how your business works.
        </h1>

        <p className="mb-6 max-w-[60ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-stone sm:mb-8">
          We design and develop websites and connected business systems
          that help you reach customers, simplify operations, and grow
          with confidence.
        </p>

        {/* Calls to action */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-quiet bg-gold px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
          >
            Book a Consultation
          </Link>

          <Link
            href="/work"
            className="inline-flex items-center justify-center rounded-quiet border border-espresso/20 px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:border-espresso hover:bg-espresso/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
          >
            Explore Our Work
          </Link>
        </div>

        {/* Featured projects */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
          {/* By Grace */}
          <Link
            href="/work#by-grace"
            aria-label="Explore the By Grace project"
            className="group block rounded-quiet focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-quiet border border-espresso/10 bg-bone-soft transition-colors duration-300 group-hover:border-gold">
                <Image
                  src="/images/projects/grace.webp"
                  alt="By Grace skateboard company e-commerce website"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1259px) 50vw, 578px"
                  className="object-cover object-top transition-transform duration-700 ease-quiet group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>

              <figcaption className="mt-5">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="inline-flex items-center gap-2 font-serif text-[1.65rem] font-medium transition-colors duration-300 group-hover:text-espresso/70">
                    By Grace

                    <span
                      aria-hidden="true"
                      className="shrink-0 font-sans text-[0.95rem] text-espresso/65 transition-all duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-espresso motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      ↗
                    </span>
                  </h2>

                  <span className="text-[0.75rem] text-stone">
                    Skateboarding & Retail
                  </span>
                </div>

                <p className="mx-auto mb-4 max-w-[48ch] px-1 text-center text-[0.9rem] leading-relaxed text-stone sm:px-4">
                  A custom-built digital storefront connecting commerce,
                  skate culture, and community.
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-espresso/10 pt-3">
                  <span className="flex items-center gap-2 text-xs font-medium text-espresso">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                    />

                    Custom Development
                  </span>

                  <span className="text-xs text-stone">
                    Stripe
                  </span>

                  <span className="text-xs text-stone">
                    Admin Dashboard
                  </span>
                </div>
              </figcaption>
            </figure>
          </Link>

          {/* The Quesadilla Calling */}
          <Link
            href="/work#quesadilla-calling"
            aria-label="Explore The Quesadilla Calling project"
            className="group block rounded-quiet focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-quiet border border-espresso/10 bg-bone-soft transition-colors duration-300 group-hover:border-gold">
                <Image
                  src="/images/projects/qc.webp"
                  alt="The Quesadilla Calling catering and event services website"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1259px) 50vw, 578px"
                  className="object-cover object-top transition-transform duration-700 ease-quiet group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </div>

              <figcaption className="mt-5">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="inline-flex items-center gap-2 font-serif text-[1.65rem] font-medium transition-colors duration-300 group-hover:text-espresso/70">
                    The Quesadilla Calling

                    <span
                      aria-hidden="true"
                      className="shrink-0 font-sans text-[0.95rem] text-espresso/65 transition-all duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-espresso motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      ↗
                    </span>
                  </h2>

                  <span className="text-[0.75rem] text-stone">
                    Food & Hospitality
                  </span>
                </div>

                <p className="mx-auto mb-4 max-w-[48ch] px-1 text-center text-[0.9rem] leading-relaxed text-stone sm:px-4">
                  A digital storefront supporting online sales, catering
                  inquiries, and private events.
                </p>

                <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-espresso/10 pt-3">
                  <span className="flex items-center gap-2 text-xs font-medium text-espresso">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                    />

                    Squarespace
                  </span>

                  <span className="text-xs text-stone">
                    E-commerce
                  </span>
                </div>
              </figcaption>
            </figure>
          </Link>
        </div>
      </div>
    </section>
  );
}