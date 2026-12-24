"use client";

import { useReveal } from "@/hooks/useReveal";

export default function Founder() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="founder"
      className="bg-bone-soft px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-295 grid-cols-1 items-start gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
      >
        {/* Left — Founder photograph */}
        <figure>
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

          <figcaption className="mt-5 border-t border-gold/40 pt-4">
            <p className="font-serif text-[1.75rem] font-medium leading-tight">
              Tyrone Henderson
            </p>

            <p className="mt-1 text-[0.8rem] tracking-[0.04em] text-stone">
              Founder & Developer, Mila V. Studio
            </p>
          </figcaption>
        </figure>

        {/* Right — Founder biography */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Meet the Founder
          </p>

          <h2 className="mb-6 text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            A practical approach.
            <br />
            A creative perspective.
          </h2>

          {/* Professional background */}
          <div className="space-y-5 text-[1rem] leading-relaxed text-stone">
            <p>
              My approach to digital development begins with
              understanding how a business operates. I believe a
              website should do more than establish an online
              presence — it should help a business connect with
              customers, simplify its operations, and move forward.
            </p>

            <p>
              My experience includes building custom e-commerce
              systems, developing payment integrations and
              administrative dashboards, and spending over a year
              managing retail websites at East 4th.
            </p>

            <p>
              That experience has given me an appreciation for
              what happens beyond the visual layer of a website,
              from the customer experience to the systems that
              support everyday business operations.
            </p>

            {/* Creative background */}
            <p>
              My creative perspective is rooted in skateboarding
              and independent culture. Skateboarding introduced
              me to different ways of thinking, creating, and
              approaching challenges.
            </p>

            <p>
              That perspective continues to influence how I work,
              bringing individuality and attention to detail into
              practical digital solutions.
            </p>
          </div>

          {/* Founder philosophy */}
          <div className="mt-7 border-t border-gold/40 pt-6">
            <p className="font-serif text-[1.45rem] font-medium italic leading-relaxed text-espresso">
              I founded Mila V. Studio to bring these two sides
              together: thoughtful design and purposeful
              development.
            </p>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">
              Whether working with a local contractor, an
              independent brand, or a growing service business,
              the goal remains the same — understand what matters
              and build around it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}