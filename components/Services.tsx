"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const services = [
  {
    title: "Web Design & Development",
    body: "Make a stronger first impression with a thoughtfully designed website that builds trust and turns visitors into potential customers.",
    linkLabel: "Explore websites",
    href: "/services#web-development",
  },
  {
    title: "Business Systems & Integrations",
    body: "Connect bookings, payments, e-commerce, and customer interactions to simplify the way your business operates.",
    linkLabel: "Explore solutions",
    href: "/services#business-systems",
  },
  {
    title: "Ongoing Digital Support",
    body: "Keep your website performing, adapt to changing business needs, and continue improving your digital presence as you grow.",
    linkLabel: "Explore care plans",
    href: "/services#care-plans",
  },
];

type Service = (typeof services)[number];

function ServiceCard({
  service,
  delay,
}: {
  service: Service;
  delay: number;
}) {
  const ref = useReveal<HTMLElement>({ delay });

  return (
    <article
      ref={ref}
      className="reveal flex h-full flex-col rounded-quiet border border-espresso/10 bg-bone p-6 transition-[border-color,box-shadow] duration-300 ease-quiet hover:border-gold hover:shadow-[0_18px_40px_-28px_rgba(37,35,31,0.25)] motion-reduce:transition-none sm:p-7 lg:p-8"
    >
      {/* Gold accent */}
      <div
        aria-hidden="true"
        className="mb-5 h-0.5 w-9 bg-gold sm:mb-7"
      />

      {/* Service title */}
      <h3 className="mb-4 text-[1.85rem] font-medium leading-[1.15] tracking-[-0.02em] lg:min-h-[2.3em]">
        {service.title}
      </h3>

      {/* Business benefit */}
      <p className="mb-6 text-pretty text-[0.95rem] leading-relaxed text-stone sm:mb-7">
        {service.body}
      </p>

      {/* Service link */}
      <Link
        href={service.href}
        className="group mt-auto flex items-center justify-between gap-3 rounded-quiet border-t border-espresso/10 pt-4 text-[0.85rem] font-medium text-espresso transition-colors duration-300 hover:text-stone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none"
      >
        {service.linkLabel}

        <span
          aria-hidden="true"
          className="shrink-0 text-lg transition-transform duration-300 ease-quiet group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
        >
          →
        </span>
      </Link>
    </article>
  );
}

export default function Services() {
  const headerRef = useReveal<HTMLElement>();
  const footerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      className="bg-bone px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div className="mx-auto max-w-295">
        {/* Section introduction */}
        <header
          ref={headerRef}
          className="reveal mb-8 sm:mb-10"
        >
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />

            Our Services
          </p>

          <h2 className="mb-5 max-w-[24ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Built around how your business actually works.
          </h2>

          <p className="max-w-[65ch] text-pretty text-[1rem] leading-relaxed text-stone sm:text-[1.05rem]">
            From establishing your online presence to simplifying
            how your business operates, we create digital
            experiences built around your goals.
          </p>
        </header>

        {/* Service categories */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              delay={index * 80}
            />
          ))}
        </div>

        {/* Pricing introduction and CTA */}
        <div
          ref={footerRef}
          className="reveal mt-8 flex flex-col items-start justify-between gap-5 border-t border-espresso/10 pt-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-serif text-[1.5rem] font-medium leading-snug text-espresso">
              Website projects starting at{" "}
              <span className="border-b border-gold">$500.</span>
            </p>

            <p className="mt-1 text-pretty text-[0.85rem] text-stone">
              Transparent pricing. Solutions tailored to your business.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-quiet border border-espresso/20 px-6 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none sm:w-auto"
          >
            View Services & Pricing

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            >
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}