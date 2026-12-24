"use client";

import { useReveal } from "@/hooks/useReveal";

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="contact"
      className="bg-espresso px-6 py-[clamp(3.5rem,7vw,6rem)] text-bone md:px-10"
    >
      <div
        ref={ref}
        className="reveal mx-auto grid max-w-295 grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"
      >
        {/* Left — Business invitation */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Let&apos;s Connect
          </p>

          <h2 className="mb-6 text-[clamp(2.75rem,4.5vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Let&apos;s talk about what&apos;s possible for your
            <span className="text-gold"> business.</span>
          </h2>

          <p className="max-w-[52ch] text-[1.05rem] leading-relaxed text-bone/75">
            Whether you&apos;re starting from scratch or looking
            to improve what&apos;s already in place, every project
            begins with understanding what you need.
          </p>
        </div>

        {/* Right — Consultation details */}
        <div className="border-t border-gold/30 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <h3 className="mb-5 text-[1.85rem] font-medium leading-snug">
            Start with a conversation.
          </h3>

          <ul className="mb-7 flex flex-col gap-3">
            {[
              "Complimentary consultation",
              "20–30 minutes",
              "No obligation",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[0.95rem] text-bone/80"
              >
                <span aria-hidden="true" className="text-gold">
                  ✓
                </span>

                {item}
              </li>
            ))}
          </ul>

          {/* Consultation CTA */}
          <div className="border-t border-gold/30 pt-6">
            <a
              href="mailto:hello@milav.studio?subject=Complimentary%20Consultation"
              className="group inline-flex items-center justify-center gap-4 rounded-quiet bg-gold px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-bone focus-visible:outline-gold"
            >
              Book a Consultation

              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>

            <p className="mt-5 text-[0.85rem] text-bone/65">
              Or reach out directly:
            </p>

            <a
              href="mailto:hello@milav.studio"
              className="mt-1 inline-block border-b border-transparent pb-1 text-[0.95rem] text-gold transition-colors duration-300 hover:border-gold hover:text-bone focus-visible:outline-gold"
            >
              hello@milav.studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}