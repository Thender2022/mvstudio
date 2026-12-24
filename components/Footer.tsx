import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
];

async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="bg-bone px-6 pb-6 pt-12 text-espresso md:px-10">
      <div className="mx-auto max-w-295">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-9 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_1fr] lg:gap-12">
          {/* Studio identity */}
          <div>
            <Link
              href="/"
              aria-label="Mila V. Studio home"
              className="mb-5 inline-flex items-baseline gap-1.5 text-espresso"
            >
              <span className="font-serif text-[1.8rem] font-semibold leading-none tracking-[-0.035em]">
                Mila V.
              </span>

              <span className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em]">
                Studio
              </span>
            </Link>

            <p className="mb-3 max-w-[34ch] text-[0.9rem] leading-relaxed text-stone">
              An independent digital development studio.
            </p>

            <p className="max-w-[34ch] font-serif text-[1.2rem] font-medium italic leading-snug text-espresso">
              Thoughtful design. Purposeful solutions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-4 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-espresso">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-transparent text-[0.9rem] text-stone transition-colors duration-300 ease-quiet hover:border-gold hover:text-espresso"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact information */}
          <div>
            <h2 className="mb-4 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-espresso">
              Connect
            </h2>

            <div className="flex flex-col items-start gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
              >
                Book a Consultation

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Link>

              <a
                href="mailto:hello@milav.studio"
                className="border-b border-transparent text-[0.9rem] text-stone transition-colors duration-300 hover:border-gold hover:text-espresso"
              >
                hello@milav.studio
              </a>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col gap-3 border-t border-gold/40 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-stone">
            © {year} Mila V. Studio. All rights reserved.
          </p>

          <a
            href="#"
            className="group inline-flex w-fit items-center gap-2 text-[0.75rem] text-stone transition-colors duration-300 hover:text-espresso"
          >
            Back to top

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-1"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}