"use client";

import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const plans = [
  {
    name: "Care Essential",
    price: 50,
    allowance: "30 minutes",
    description:
      "Protect your website with routine maintenance, monitoring, and essential technical support for continued peace of mind.",
    features: [
      "Routine website health checks",
      "Applicable security and dependency updates",
      "Uptime monitoring",
      "Backup monitoring where supported",
      "Text and image replacements",
      "Basic technical troubleshooting",
      "Business-hours email support",
    ],
  },
  {
    name: "Care Plus",
    price: 75,
    allowance: "1 hour",
    description:
      "Maintain an up-to-date digital presence with ongoing maintenance and greater flexibility for website improvements.",
    features: [
      "Everything in Care Essential",
      "Service and pricing updates",
      "Small content additions",
      "Minor layout adjustments",
      "Website performance review",
      "Minor functionality adjustments",
    ],
  },
  {
    name: "Care Partner",
    price: 100,
    allowance: "2 hours",
    description:
      "Continuously improve your digital presence with proactive support, priority scheduling, and ongoing recommendations.",
    features: [
      "Everything in Care Plus",
      "Priority scheduling",
      "Minor feature additions",
      "New website sections",
      "Integration adjustments",
      "User experience improvements",
      "Monthly improvement recommendation",
    ],
  },
];

type CarePlan = (typeof plans)[number];

function CarePlanCard({
  plan,
  delay,
}: {
  plan: CarePlan;
  delay: number;
}) {
  const ref = useReveal<HTMLElement>({ delay });

  return (
    <article
      ref={ref}
      className="reveal flex h-full flex-col border-t-2 border-gold/70 pt-6"
    >
      {/* Plan name */}
      <h3 className="mb-4 text-[1.85rem] font-medium leading-tight">
        {plan.name}
      </h3>

      {/* Monthly price */}
      <div className="mb-4 flex items-baseline gap-1">
        <span className="font-serif text-[3.5rem] font-medium leading-none tracking-[-0.035em]">
          ${plan.price}
        </span>

        <span className="text-[0.85rem] text-stone">
          / month
        </span>
      </div>

      {/* Monthly update allowance */}
      <div className="mb-5 flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
        />

        <p className="text-[0.85rem] font-medium text-espresso">
          Up to {plan.allowance} of updates per month
        </p>
      </div>

      {/* Plan purpose */}
      <p className="mb-6 max-w-[38ch] text-pretty text-[0.95rem] leading-relaxed text-stone">
        {plan.description}
      </p>

      {/* Plan inclusions */}
      <ul className="flex flex-col gap-3 border-t border-espresso/10 pt-5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-espresso/85"
          >
            <span
              aria-hidden="true"
              className="mt-px shrink-0 text-[#947B49]"
            >
              ✓
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function CarePlans() {
  const headerRef = useReveal<HTMLElement>();
  const footerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="care-plans"
      className="bg-bone-soft px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div className="mx-auto max-w-295">
        {/* Section introduction */}
        <header ref={headerRef} className="reveal mb-10">
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Ongoing Digital Support
          </p>

          <h2 className="mb-5 max-w-[26ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Support that goes beyond launch.
          </h2>

          <p className="max-w-[65ch] text-pretty text-[1.05rem] leading-relaxed text-stone">
            Your business continues to evolve after your website
            launches. Choose the level of ongoing support that
            fits your needs, or manage your website independently.
          </p>
        </header>

        {/* Monthly plan comparison */}
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-3 lg:gap-10">
          {plans.map((plan, index) => (
            <CarePlanCard
              key={plan.name}
              plan={plan}
              delay={index * 80}
            />
          ))}
        </div>

        {/* Support policies and CTA */}
        <div
          ref={footerRef}
          className="reveal mt-10 border-t border-espresso/15 pt-7"
        >
          <h3 className="mb-5 text-center text-[1.65rem] font-medium">
            How monthly support works.
          </h3>

          {/* Request batching and turnaround */}
          <p className="mx-auto mb-4 max-w-[85ch] text-center text-[0.85rem] leading-relaxed text-stone">
            Update requests should be submitted as one
            consolidated list. Routine, in-scope requests are
            completed within three business days of receipt,
            with Care Partner clients receiving priority
            turnaround within one business day.
          </p>

          {/* Monthly allowances and overages */}
          <p className="mx-auto mb-4 max-w-[85ch] text-center text-[0.85rem] leading-relaxed text-stone">
            Unused monthly update time does not roll over.
            Additional eligible work is billed at $50 per hour
            with client approval before work begins. Larger
            features and custom systems are quoted separately.
          </p>

          {/* Plan boundaries */}
          <p className="mx-auto mb-4 max-w-[85ch] text-center text-[0.85rem] leading-relaxed text-stone">
            All Care plans are optional. Hosting, domains, and
            third-party subscriptions are billed separately.
            Monthly update allowances apply to work within the
            scope of your selected plan.
          </p>

          {/* Availability and cancellation */}
          <p className="mx-auto max-w-[85ch] text-center text-[0.85rem] leading-relaxed text-stone">
            Support is provided during agreed business hours.
            Complex technical issues may require additional
            assessment and scheduling. Monthly plans require
            30 days&apos; written notice for cancellation.
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-quiet border border-espresso/20 px-6 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none sm:w-auto"
            >
              Discuss your support needs

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}