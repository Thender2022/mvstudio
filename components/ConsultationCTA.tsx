import Link from "next/link";

type ConsultationCTAProps = {
  title?: string;
  description?: string;
};

export default function ConsultationCTA({
  title = "Not sure where to start?",
  description = "You don't need to have everything figured out. Let's talk about your business, your goals, and the right solution for you.",
}: ConsultationCTAProps) {
  return (
    <section className="bg-espresso px-6 py-[clamp(3.5rem,7vw,6rem)] text-bone md:px-10">
      <div className="mx-auto flex max-w-295 flex-col items-center text-center">
        {/* Gold accent */}
        <span
          aria-hidden="true"
          className="mb-6 h-px w-10 bg-gold"
        />

        {/* Consultation invitation */}
        <h2 className="mb-5 max-w-[24ch] text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
          {title}
        </h2>

        <p className="mb-7 max-w-[60ch] text-[1.05rem] leading-relaxed text-bone/75">
          {description}
        </p>

        {/* Consultation CTA */}
        <Link
          href="/#contact"
          className="group inline-flex items-center justify-center gap-4 rounded-quiet bg-gold px-8 py-[0.95rem] text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-bone focus-visible:outline-gold"
        >
          Book a Consultation

          <span
            aria-hidden="true"
            className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </Link>

        {/* Consultation reassurance */}
        <p className="mt-5 text-[0.8rem] text-bone/65">
          Complimentary · 20–30 minutes · No obligation
        </p>
      </div>
    </section>
  );
}