import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description:
    "Request a complimentary consultation with Mila V. Studio to discuss your website, business systems, and digital development needs.",
};

const consultationBenefits = [
  "Complimentary 20–30 minute consultation",
  "An honest assessment of your business needs",
  "A tailored solution and pricing recommendation",
  "No pressure or obligation",
];

export default function ContactPage() {
  return (
    <main className="bg-bone">
      <section className="px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10">
        <div className="mx-auto grid max-w-295 grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left — Consultation introduction */}
          <div>
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-gold"
              />
              Let&apos;s Connect
            </p>

            <h1 className="mb-6 text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
              Good things begin with a conversation.
            </h1>

            <p className="mb-8 max-w-[48ch] text-[1.05rem] leading-relaxed text-stone">
              Tell us a little about your business, where you
              are today, and what you&apos;re looking to accomplish.
              Together, we&apos;ll explore the right digital solution
              for your needs.
            </p>

            {/* Consultation expectations */}
            <div className="border-t border-gold/50 pt-6">
              <h2 className="mb-5 text-[1.75rem] font-medium">
                What to expect.
              </h2>

              <ul className="flex flex-col gap-4">
                {consultationBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-espresso/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-px shrink-0 text-[#947B49]"
                    >
                      ✓
                    </span>

                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct contact information */}
            <div className="mt-8 border-t border-espresso/10 pt-6">
              <h2 className="mb-3 text-[1.5rem] font-medium">
                Prefer a direct conversation?
              </h2>

              <a
                href="mailto:hello@milav.studio"
                className="inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[0.95rem] font-medium text-espresso transition-colors duration-300 hover:text-stone"
              >
                hello@milav.studio

                <span aria-hidden="true">↗</span>
              </a>

              <p className="mt-4 max-w-[40ch] text-[0.85rem] leading-relaxed text-stone">
                We aim to respond within one business day.
                Consultation times are arranged individually.
              </p>
            </div>
          </div>

          {/* Right — Client inquiry form */}
          <InquiryForm />
        </div>
      </section>
    </main>
  );
}