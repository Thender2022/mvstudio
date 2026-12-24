"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const packages = [
  {
    name: "Essential",
    price: "$500–$800",
    description:
      "For a professional online presence and a straightforward way for customers to get in touch.",
    features: [
      "Up to 5 standard pages",
      "Responsive, mobile-friendly design",
      "Contact and inquiry form",
      "Basic SEO setup and analytics",
      "Social media links",
      "Deployment and launch",
      "1 revision round",
    ],
    featured: false,
  },
  {
    name: "Professional",
    price: "$900–$1,200",
    description:
      "For stronger conversion and tools that help run everyday business operations.",
    features: [
      "Up to 10 pages with more involved custom design",
      "Enhanced SEO and conversion tracking",
      "Advanced lead capture",
      "Standard booking, payment or deposit integrations",
      "Structured quote-request forms",
      "3 revision rounds",
    ],
    featured: true,
  },
  {
    name: "Custom",
    price: "$1,500+",
    description:
      "For an advanced digital solution beyond a standard service website.",
    features: [
      "E-commerce with cart and checkout",
      "Customer portals and dashboards",
      "Database and API integrations",
      "Workflow automation",
      "Custom booking or operational systems",
      "5 revision rounds",
    ],
    featured: false,
  },
];

type Package = (typeof packages)[number];

function PricingCard({
  plan,
  delay,
}: {
  plan: Package;
  delay: number;
}) {
  const ref = useReveal<HTMLElement>({ delay });

  return (
    <article
      ref={ref}
      className={`reveal relative flex h-full flex-col rounded-quiet border p-7 transition-[border-color,box-shadow] duration-300 ease-quiet lg:p-8 ${
        plan.featured
          ? "border-gold bg-bone/50 shadow-[0_15px_40px_-30px_rgba(37,35,31,0.3)]"
          : "border-espresso/15 bg-bone hover:border-gold"
      }`}
    >
      {/* Featured package accent */}
      {plan.featured && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.75 bg-gold"
        />
      )}

      {/* Package introduction */}
      <div className="mb-5">
        <h3 className="mb-3 text-[1.85rem] font-medium leading-tight">
          {plan.name}
        </h3>

        <div className="mb-3 min-h-5">
          {plan.featured && (
            <span className="inline-block rounded-quiet bg-gold/15 px-2 py-1 text-[0.65rem] font-medium uppercase tracking-[0.08em] text-espresso">
              Ideal for growing service businesses
            </span>
          )}
        </div>

        <p className="mb-4 font-serif text-[clamp(2.5rem,3.5vw,3.25rem)] font-medium leading-none tracking-[-0.035em] text-espresso">
          {plan.price}
        </p>

        <p className="text-[0.95rem] leading-relaxed text-stone">
          {plan.description}
        </p>
      </div>

      {/* Package features */}
      <ul className="mb-8 flex flex-col gap-3 border-t border-espresso/10 pt-5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-espresso/85"
          >
            <span
              aria-hidden="true"
              className="mt-px shrink-0 font-medium text-[#947B49]"
            >
              ✓
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Consultation button */}
      <Link
        href="/#contact"
        className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-quiet px-5 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] transition-all duration-300 ease-quiet hover:-translate-y-px ${
          plan.featured
            ? "bg-gold text-espresso hover:bg-espresso hover:text-bone"
            : "border border-espresso/20 text-espresso hover:border-espresso hover:bg-espresso/5"
        }`}
      >
        Book a Consultation

        <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}

export default function Pricing() {
  const headerRef = useReveal<HTMLElement>();
  const footerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="pricing"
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
            Packages & Pricing
          </p>

          <h2 className="mb-5 max-w-[26ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Clear starting prices.
            <br />
            No mystery quote.
          </h2>

          <p className="max-w-[70ch] text-[1.05rem] leading-relaxed text-stone">
            Every business runs differently, so these are starting
            ranges — not a menu you have to figure out alone.
            Book a free consultation and we&apos;ll recommend the
            package that actually fits how you get customers.
          </p>
        </header>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.map((plan, index) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              delay={index * 80}
            />
          ))}
        </div>

        {/* Pricing clarification */}
        <div ref={footerRef} className="reveal mt-7">
          <p className="mx-auto max-w-[90ch] text-center text-[0.8rem] leading-relaxed text-stone">
            Final pricing depends on functionality, integrations,
            and scope, and is confirmed after your free 20–30
            minute consultation, before any work begins.
            Large content migrations are quoted separately.
          </p>

          {/* Care plans introduction */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 border-y border-espresso/10 bg-bone-soft/50 px-5 py-6 sm:flex-row sm:items-center md:px-7">
            <div>
              <h3 className="mb-2 font-serif text-[1.5rem] font-medium">
                Optional monthly care from{" "}
                <span className="border-b border-gold">
                  $50/mo.
                </span>
              </h3>

              <p className="max-w-[70ch] text-[0.9rem] leading-relaxed text-stone">
                Keep your website working after launch with
                applicable updates, backup monitoring, uptime
                checks, and technical support. Or manage it
                yourself — your call.
              </p>
            </div>

            <a
              href="#care-plans"
              className="group inline-flex shrink-0 items-center gap-3 border-b border-gold/60 pb-1 text-[0.85rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
            >
              Explore care plans

              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-quiet group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}