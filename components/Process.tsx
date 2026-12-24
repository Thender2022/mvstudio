"use client";

import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with a conversation to understand your business, your customers, and what you want to accomplish.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We recommend the right solution, establish a clear project scope, and agree on pricing before work begins.",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "We bring your project to life through thoughtful design, development, collaboration, and feedback.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "We launch your website, guide you through the finished product, and offer optional ongoing support.",
  },
];

function ProcessStep({
  step,
  delay,
}: {
  step: (typeof steps)[number];
  delay: number;
}) {
  const ref = useReveal<HTMLLIElement>({ delay });

  return (
    <li
      ref={ref}
      className="reveal border-t border-gold/60 pt-5"
    >
      <span className="mb-4 block font-serif text-[2rem] font-medium leading-none text-gold">
        {step.number}
      </span>

      <h3 className="mb-3 text-[1.65rem] font-medium leading-tight">
        {step.title}
      </h3>

      <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-stone">
        {step.description}
      </p>
    </li>
  );
}

export default function Process() {
  const headerRef = useReveal<HTMLElement>();
  const footerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="process"
      className="bg-bone px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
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
            How We Work
          </p>

          <h2 className="mb-5 text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            From conversation to launch.
          </h2>

          <p className="max-w-[65ch] text-[1.05rem] leading-relaxed text-stone">
            A collaborative process with clear expectations,
            thoughtful decisions, and no unnecessary complications.
          </p>
        </header>

        {/* Project process */}
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.number}
              step={step}
              delay={index * 80}
            />
          ))}
        </ol>

        {/* Consultation invitation */}
        <div
          ref={footerRef}
          className="reveal mt-9 flex flex-col items-start justify-between gap-5 border-t border-espresso/10 pt-6 sm:flex-row sm:items-center"
        >
          <p className="text-[0.9rem] text-stone">
            Every project begins with a complimentary conversation.
            No pressure, no obligation.
          </p>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 border-b border-gold/60 pb-1 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
          >
            Start with a free consultation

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