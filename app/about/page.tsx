import type { Metadata } from "next";
import Link from "next/link";
import Founder from "@/components/Founder";
import StudioPrinciples from "@/components/StudioPrinciples";
import ConsultationCTA from "@/components/ConsultationCTA";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Learn about Mila V. Studio, an independent digital development studio founded by Tyrone Henderson, combining creative thinking, technical experience, and a business-first approach.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Studio introduction */}
      <section className="bg-bone px-6 pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3rem,6vw,5rem)] md:px-10">
        <div className="mx-auto max-w-295">
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            The Studio
          </p>

          <h1 className="mb-6 max-w-[26ch] text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Independent by design.
            <br />
            Intentional by nature.
          </h1>

          <p className="mb-5 max-w-[65ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-stone">
            Mila V. Studio is an independent digital development
            studio bringing together creative thinking, technical
            experience, and an understanding of how businesses
            operate.
          </p>

          <p className="mb-8 max-w-[65ch] text-[1rem] leading-relaxed text-stone">
            We believe the most effective digital solutions
            begin with understanding the people and businesses
            behind them. Our work is shaped by curiosity,
            purpose, and a commitment to building what
            genuinely makes sense.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#founder"
              className="group inline-flex items-center justify-center gap-3 rounded-quiet bg-gold px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone"
            >
              Meet the Founder

              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>

            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-quiet border border-espresso/20 px-6 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:border-espresso hover:bg-espresso/5"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      <Founder />

      <StudioPrinciples />

      <ConsultationCTA
        title="Good partnerships begin with a conversation."
        description="Tell us about your business, where you are today, and where you want to go. We'll explore how the right digital solution can help you get there."
      />
    </main>
  );
}