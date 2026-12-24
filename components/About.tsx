"use client";

import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="bg-bone-soft px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-295 grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
      >
        {/* Founder photograph — temporary placeholder */}
        <div
          aria-hidden="true"
          className="relative flex aspect-[4/5] w-full max-w-120 items-center justify-center overflow-hidden rounded-quiet border border-espresso/10 bg-bone"
        >
          <div className="text-center">
            <span className="mx-auto mb-4 block h-px w-10 bg-gold" />

            <p className="text-[0.75rem] uppercase tracking-[0.16em] text-stone">
              Founder Portrait
            </p>
          </div>
        </div>

        {/* Studio introduction */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            The Studio
          </p>

          <h2 className="mb-6 text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Independent by design.
            <br />
            Intentional by nature.
          </h2>

          <p className="mb-5 max-w-[55ch] text-[1.05rem] leading-relaxed text-stone">
            Mila V. Studio brings together creative thinking,
            hands-on development experience, and an understanding
            of how businesses operate.
          </p>

          <p className="mb-5 max-w-[55ch] text-[1.05rem] leading-relaxed text-stone">
            From custom e-commerce systems to managing websites
            for an operating retail business, our experience
            extends beyond the visual layer.
          </p>

          <p className="max-w-[55ch] text-[1.05rem] leading-relaxed text-stone">
            Our goal is simple: to be a dependable digital partner,
            building thoughtful solutions that help businesses
            connect with their customers and move forward with
            confidence.
          </p>

          {/* Founder signature */}
          <div className="mt-7 border-t border-gold/40 pt-5">
            <p className="font-serif text-[1.6rem] font-medium leading-tight text-espresso">
              Tyrone Henderson
            </p>

            <p className="mt-1 text-[0.75rem] tracking-[0.04em] text-stone">
              Founder & Developer, Mila V. Studio
            </p>
          </div>

          {/* Temporary consultation link */}
          <a
            href="#contact"
            className="group mt-7 inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
          >
            Let&apos;s start a conversation

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}