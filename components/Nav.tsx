"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  /* Sticky navigation appearance */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu using Escape */
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 motion-reduce:transition-none ${
        scrolled
          ? "border-gold/40 bg-bone/95"
          : "border-gold/25 bg-bone/80"
      }`}
    >
      <div className="px-6 md:px-10">
        <div className="mx-auto flex max-w-295 items-center justify-between gap-6 py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-5">
          {/* Wordmark */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label="Mila V. Studio home"
            className="inline-flex w-fit items-baseline gap-1.5 rounded-quiet text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso"
          >
            <span className="font-serif text-[1.8rem] font-semibold leading-none tracking-[-0.035em]">
              Mila V.
            </span>

            <span className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em]">
              Studio
            </span>
          </Link>

          {/* Centered desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-9 text-[0.9rem] lg:flex"
          >
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative whitespace-nowrap rounded-quiet text-espresso transition-colors duration-300 hover:text-espresso/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transition-none"
                >
                  {link.label}

                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-300 ease-quiet motion-reduce:transition-none ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop consultation button */}
          <div className="hidden justify-end lg:flex">
            <Link
              href="/contact"
              aria-current={
                pathname === "/contact" ? "page" : undefined
              }
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-quiet bg-gold px-5 py-3 text-[0.85rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transform-none motion-reduce:transition-none"
            >
              Book a Consultation

              <span
                aria-hidden="true"
                className="text-base leading-none transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              >
                ↗
              </span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-quiet p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso/70 lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-[22px] bg-espresso transition-transform duration-300 motion-reduce:transition-none ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />

            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-[22px] bg-espresso transition-opacity duration-200 motion-reduce:transition-none ${
                open ? "opacity-0" : ""
              }`}
            />

            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-[22px] bg-espresso transition-transform duration-300 motion-reduce:transition-none ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!open}
        className={`bg-bone transition-[max-height] duration-300 ease-quiet motion-reduce:transition-none lg:hidden ${
          open
            ? "max-h-[min(400px,calc(100dvh_-_5rem))] overflow-y-auto overscroll-contain border-t border-gold/20"
            : "max-h-0 overflow-hidden"
        }`}
      >
        <div className="flex flex-col px-6 md:px-10">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center justify-between border-b border-espresso/10 py-4 text-base transition-colors duration-300 hover:text-stone focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-espresso motion-reduce:transition-none ${
                  isActive
                    ? "font-medium text-espresso"
                    : "text-espresso/80"
                }`}
              >
                {link.label}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                  />
                )}
              </Link>
            );
          })}

          {/* Mobile consultation button */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            aria-current={
              pathname === "/contact" ? "page" : undefined
            }
            className="group my-5 inline-flex items-center justify-center gap-3 rounded-quiet bg-gold px-5 py-3.5 text-sm font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:-translate-y-px hover:bg-espresso hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso motion-reduce:transform-none motion-reduce:transition-none"
          >
            Book a Consultation

            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-quiet group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            >
              ↗
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}