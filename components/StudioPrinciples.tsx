export default function StudioPrinciples() {
  return (
    <section
      id="philosophy"
      className="bg-espresso px-6 py-[clamp(3.5rem,7vw,6rem)] text-bone md:px-10"
    >
      <div className="mx-auto grid max-w-295 grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        {/* Studio philosophy */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Our Philosophy
          </p>

          <h2 className="mb-6 text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            Understand the business.
            <br />
            <span className="text-gold">
              Build what it needs.
            </span>
          </h2>

          <p className="mb-8 max-w-[50ch] text-[1.05rem] leading-relaxed text-bone/75">
            Technology should serve a purpose beyond looking
            good. Every decision we make begins with understanding
            how a business operates, what its customers need,
            and where a digital solution can make a meaningful
            difference.
          </p>

          <p className="max-w-[35ch] font-serif text-[1.5rem] italic leading-snug text-gold">
            Design gets attention. The system behind it gets clients.
          </p>
        </div>

        {/* Guiding principles */}
        <div className="lg:pt-8">
          <article className="border-t border-gold/30 py-6">
            <h3 className="mb-3 text-[1.75rem] font-medium">
              Purpose before design.
            </h3>

            <p className="max-w-[55ch] text-[0.95rem] leading-relaxed text-bone/70">
              We start with questions, not templates.
              Understanding your goals, customers, and everyday
              challenges helps us build solutions that serve your
              business rather than complicate it.
            </p>
          </article>

          <article className="border-t border-gold/30 py-6">
            <h3 className="mb-3 text-[1.75rem] font-medium">
              Clarity and transparency.
            </h3>

            <p className="max-w-[55ch] text-[0.95rem] leading-relaxed text-bone/70">
              Honest recommendations, clear expectations, and
              straightforward communication. We believe you
              should understand what you are investing in,
              why it matters, and what to expect throughout
              the process.
            </p>
          </article>

          <article className="border-y border-gold/30 py-6">
            <h3 className="mb-3 text-[1.75rem] font-medium">
              Built for what comes next.
            </h3>

            <p className="max-w-[55ch] text-[0.95rem] leading-relaxed text-bone/70">
              Your business will change over time. We approach
              every project with adaptability, maintainability,
              and independence in mind, giving you a digital
              foundation that can grow alongside you.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}