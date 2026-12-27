"use client";

import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const projects = [
  {
    id: "by-grace",
    name: "ByGrace",
    industry: "Skateboarding & Retail",
    image: "/images/projects/grace.webp",
    alt: "ByGrace skateboard company e-commerce website",
    objective:
      "Create a digital presence that brings together the company's products, skate team, videos, and community.",
    solution:
      "A custom-developed e-commerce website combining an online storefront, integrated Stripe checkout, and a secured admin dashboard for managing team members and video content.",
    features: [
      "Custom e-commerce storefront",
      "Stripe payment integration",
      "Product catalog and checkout",
      "Secured admin dashboard",
      "Team member management",
      "Video content management",
    ],
    technologies: [
      "Custom Development",
      "Next.js",
      "Stripe",
      "E-commerce",
    ],
    liveUrl: "https://by-grace-six.vercel.app/",
  },
  {
    id: "fawkyumean",
    name: "FAWKYUMEAN",
    industry: "Skateboarding & Apparel",
    image: "/images/projects/fym.webp",
    alt: "FAWKYUMEAN custom skateboard clothing e-commerce storefront",
    objective:
      "Create an online shopping experience that reflects the identity of an independent skateboard clothing company.",
    solution:
      "A custom headless storefront powered by Shopify, combining greater control over the frontend experience with an established commerce platform.",
    features: [
      "Custom storefront development",
      "Headless Shopify integration",
      "Product browsing and presentation",
      "E-commerce functionality",
      "Responsive shopping experience",
    ],
    technologies: [
      "Custom Development",
      "Next.js",
      "Headless Shopify",
      "E-commerce",
    ],
    liveUrl: null,
  },
  {
    id: "quesadilla-calling",
    name: "The Quesadilla Calling",
    industry: "Food & Hospitality",
    image: "/images/projects/qc.webp",
    alt: "The Quesadilla Calling Squarespace catering and event services website",
    objective:
      "Establish an online presence for a local food business offering pop-ups, catering, merchandise, and private events.",
    solution:
      "A Squarespace website combining e-commerce functionality with service information and direct customer inquiries through an established website platform.",
    features: [
      "Squarespace website development",
      "Online store and merchandise",
      "Catering service presentation",
      "Private event inquiries",
      "Responsive website layout",
    ],
    technologies: [
      "Squarespace",
      "E-commerce",
      "Service-Based Website",
    ],
    liveUrl: null,
  },
];

type Project = (typeof projects)[number];

function PortfolioProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useReveal<HTMLElement>();
  const reversed = index % 2 !== 0;

  return (
    <article
      ref={ref}
      id={project.id}
      className={`reveal grid scroll-mt-28 grid-cols-1 items-center gap-9 border-t border-espresso/15 py-10 lg:gap-14 lg:py-14 ${
        reversed
          ? "lg:grid-cols-[0.9fr_1.1fr]"
          : "lg:grid-cols-[1.1fr_0.9fr]"
      }`}
    >
      {/* Project visual */}
      <figure className={reversed ? "lg:order-2" : ""}>
        <div className="relative aspect-[2/1] overflow-hidden rounded-quiet border border-espresso/10 bg-white">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 1023px) 100vw, 55vw"
            className="object-contain"
          />
        </div>

        {/* Technology labels */}
        <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.technologies.map((technology, index) => (
            <span
              key={technology}
              className="flex items-center gap-2 text-[0.75rem] text-stone"
            >
              {index === 0 && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
              )}

              {technology}
            </span>
          ))}
        </figcaption>
      </figure>

      {/* Project case study */}
      <div className={reversed ? "lg:order-1" : ""}>
        <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-stone">
          {project.industry}
        </p>

        <h2 className="mb-6 text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.025em]">
          {project.name}
        </h2>

        {/* Project objective */}
        <div className="mb-5">
          <h3 className="mb-2 font-sans text-[0.75rem] font-medium uppercase tracking-[0.12em] text-espresso">
            The Objective
          </h3>

          <p className="text-[0.95rem] leading-relaxed text-stone">
            {project.objective}
          </p>
        </div>

        {/* Project solution */}
        <div className="mb-6">
          <h3 className="mb-2 font-sans text-[0.75rem] font-medium uppercase tracking-[0.12em] text-espresso">
            The Solution
          </h3>

          <p className="text-[0.95rem] leading-relaxed text-stone">
            {project.solution}
          </p>
        </div>

        {/* Project capabilities */}
        <div className="border-t border-gold/40 pt-5">
          <h3 className="mb-4 font-sans text-[0.75rem] font-medium uppercase tracking-[0.12em] text-espresso">
            Key Functionality
          </h3>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-stone"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[#947B49]"
                >
                  ✓
                </span>

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Live website — available only for active projects */}
        {project.liveUrl && (
          <div className="mt-7">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name} live website (opens in a new tab)`}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-quiet border border-espresso/20 px-6 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none sm:w-auto"
            >
              Visit live website

              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                ↗
              </span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section
      id="projects"
      className="bg-bone-soft px-6 py-5 md:px-10"
    >
      <div className="mx-auto max-w-295">
        {projects.map((project, index) => (
          <PortfolioProject
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}