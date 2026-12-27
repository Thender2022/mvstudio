"use client";

import Image from "next/image";
import Link from "next/link";
import { useReveal } from "@/hooks/useReveal";

const projects = [
  {
    title: "ByGrace",
    industry: "Skateboarding & Retail",
    image: "/images/projects/grace.webp",
    alt: "ByGrace skateboard company e-commerce website",
    description:
      "A custom-built e-commerce website connecting skateboarding, retail, and community.",
    details:
      "Built with integrated Stripe checkout and a secured admin dashboard for managing team members and video content.",
    technologies: [
      "Custom Development",
      "Next.js",
      "Stripe Checkout",
      "Admin Dashboard",
    ],
    href: "/work#by-grace",
    liveUrl: "https://by-grace-six.vercel.app/",
  },
  {
    title: "FAWKYUMEAN",
    industry: "Skateboarding & Apparel",
    image: "/images/projects/fym.webp",
    alt: "FAWKYUMEAN independent skateboard clothing e-commerce storefront",
    description:
      "A tailored e-commerce storefront built for an independent skateboard clothing company.",
    details:
      "Combining a distinctive brand experience with the flexibility of a custom storefront powered by Shopify.",
    technologies: [
      "Custom Development",
      "Next.js",
      "Headless Shopify",
      "E-commerce",
    ],
    href: "/work#fawkyumean",
    liveUrl: null,
  },
];

type Project = (typeof projects)[number];

function ProjectCard({
  project,
  delay,
}: {
  project: Project;
  delay: number;
}) {
  const ref = useReveal<HTMLElement>({ delay });

  return (
    <article
      ref={ref}
      className="reveal grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12"
    >
      {/* Project screenshot */}
      <div className="group overflow-hidden rounded-quiet border border-espresso/10 bg-bone">
        <div className="relative aspect-[2/1] overflow-hidden">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc(100vw - 80px), (max-width: 1259px) 55vw, 650px"
            className="object-cover object-top transition-transform duration-700 ease-quiet group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>
      </div>

      {/* Project details */}
      <div>
        <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-stone">
          {project.industry}
        </p>

        <h3 className="mb-5 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em]">
          {project.title}
        </h3>

        <p className="mb-4 max-w-[48ch] text-pretty text-base leading-relaxed text-stone">
          {project.description}
        </p>

        <p className="mb-6 max-w-[48ch] text-pretty text-base leading-relaxed text-stone">
          {project.details}
        </p>

        {/* Technical capabilities */}
        <div className="mb-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-espresso/10 pt-4 sm:gap-x-5 sm:gap-y-3">
          {project.technologies.map((technology, index) => (
            <span
              key={technology}
              className={
                index === 0
                  ? "flex items-center gap-2 text-xs font-medium text-espresso"
                  : "text-xs text-stone"
              }
            >
              {index === 0 && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                />
              )}

              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href={project.href}
            className="group inline-flex items-center gap-3 rounded-quiet border-b border-gold/60 pb-1 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none"
          >
            Explore the project

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
            >
              →
            </span>
          </Link>

          {/* Live website — available only for active projects */}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website (opens in a new tab)`}
              className="group inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none"
            >
              Visit live website

              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                ↗
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const headerRef = useReveal<HTMLElement>();

  return (
    <section
      id="work"
      className="bg-bone-soft px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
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

            Selected Work
          </p>

          <h2 className="mb-5 max-w-[24ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Different businesses.
            <br />
            Purposeful solutions.
          </h2>

          <p className="max-w-[65ch] text-pretty text-base leading-relaxed text-stone sm:text-[1.05rem]">
            Every project brings a different challenge. Explore
            how we bring design and technology together to build
            solutions around real business needs.
          </p>
        </header>

        {/* Featured projects */}
        <div className="flex flex-col divide-y divide-espresso/10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="py-8 first:pt-0 last:pb-0 sm:py-12 lg:py-14"
            >
              <ProjectCard
                project={project}
                delay={100}
              />
            </div>
          ))}
        </div>

        {/* Portfolio CTA */}
        <div className="mt-8 flex justify-start border-t border-espresso/10 pt-6 sm:mt-10 sm:justify-end">
          <Link
            href="/work"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-quiet border border-espresso/20 px-6 py-3.5 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:border-espresso hover:bg-espresso/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none sm:w-auto"
          >
            View All Work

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