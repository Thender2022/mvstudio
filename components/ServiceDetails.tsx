"use client";

import { useReveal } from "@/hooks/useReveal";

const services = [
  {
    id: "web-development",
    title: "Web Design & Development",
    description:
      "Turn your online presence into a useful tool for attracting customers, building trust, and generating new business opportunities.",
    capabilities: [
      "Responsive business websites",
      "Service and product presentation",
      "Lead generation and customer inquiries",
      "Search engine optimization and analytics",
      "E-commerce storefronts",
      "Ongoing website improvements",
    ],
  },
  {
    id: "business-systems",
    title: "Business Systems & Integrations",
    description:
      "Make it easier for customers to do business with you while reducing unnecessary administrative work and simplifying everyday operations.",
    capabilities: [
      "Appointment booking and scheduling",
      "Payment and deposit collection",
      "Structured quote-request forms",
      "CRM and third-party integrations",
      "Customer portals and dashboards",
      "Custom workflows and automation",
    ],
  },
];

type Service = (typeof services)[number];

function ServiceDetail({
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
      id={service.id}
      className="reveal grid grid-cols-1 gap-6 border-t border-espresso/15 py-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-10"
    >
      {/* Business benefits */}
      <div>
        <h3 className="mb-4 max-w-[24ch] text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em]">
          {service.title}
        </h3>

        <p className="max-w-[48ch] text-[1rem] leading-relaxed text-stone">
          {service.description}
        </p>
      </div>

      {/* Practical capabilities */}
      <ul className="grid grid-cols-1 content-center gap-x-6 gap-y-4 sm:grid-cols-2">
        {service.capabilities.map((capability) => (
          <li
            key={capability}
            className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-espresso/85"
          >
            <span
              aria-hidden="true"
              className="mt-px shrink-0 text-[#947B49]"
            >
              ✓
            </span>

            <span>{capability}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ServiceDetails() {
  const headerRef = useReveal<HTMLElement>();
  const footerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="service-details"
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
            What We Build
          </p>

          <h2 className="mb-5 text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Technology with a purpose.
          </h2>

          <p className="max-w-[65ch] text-[1.05rem] leading-relaxed text-stone">
            Every business has different requirements. We bring
            together design, development, and practical technology
            to create solutions that serve a real purpose.
          </p>
        </header>

        {/* Detailed services */}
        <div>
          {services.map((service, index) => (
            <ServiceDetail
              key={service.id}
              service={service}
              delay={index * 80}
            />
          ))}
        </div>

        {/* Integration philosophy */}
        <div
          ref={footerRef}
          className="reveal border-t border-gold/50 pt-7"
        >
          <h3 className="mb-3 text-[1.75rem] font-medium">
            The right tools, not unnecessary complexity.
          </h3>

          <p className="max-w-[85ch] text-[0.95rem] leading-relaxed text-stone">
            When established platforms already provide the
            functionality your business needs, we configure and
            integrate them. When your requirements call for custom
            functionality, data management, or operational
            workflows, we develop a solution around your business.
          </p>

          <a
            href="#pricing"
            className="group mt-5 inline-flex items-center gap-3 border-b border-gold/60 pb-1 text-[0.85rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
          >
            Compare packages and pricing

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}