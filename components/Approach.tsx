"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

export default function Approach() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="approach"
      className="bg-espresso px-6 py-[clamp(3.5rem,7vw,6rem)] text-bone md:px-10"
    >
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-295 grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
      >
        {/* Studio philosophy */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />

            Our Approach
          </p>

          <h2 className="text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Understand the business.
            <br />

            <span className="text-gold">
              Build what it needs.
            </span>
          </h2>
        </div>

        {/* Supporting content */}
        <div>
          <p className="mb-5 max-w-[52ch] text-pretty text-[1rem] leading-relaxed text-bone/80 sm:text-[1.05rem]">
            From contractors and personal trainers to local service
            businesses, every business operates differently. We start
            by understanding how you attract customers, deliver services,
            and generate revenue before recommending a digital solution.
          </p>

          <p className="max-w-[52ch] text-pretty text-[1rem] leading-relaxed text-bone/80 sm:text-[1.05rem]">
            Whether it&apos;s generating inquiries, simplifying bookings,
            selling products, or improving everyday operations, we build
            around what your business actually needs.
          </p>

          {/* Studio philosophy statement */}
          <div className="mt-7 border-t border-gold/30 pt-5">
            <p className="text-pretty font-serif text-[1.5rem] font-medium italic leading-snug text-gold">
              Design gets attention. The system behind it gets clients.
            </p>
          </div>

          {/* Consultation link */}
          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center gap-3 rounded-quiet border-b border-gold/40 pb-1 text-[0.9rem] font-medium text-gold transition-colors duration-300 ease-quiet hover:border-bone hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
          >
            Start with a free consultation

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}