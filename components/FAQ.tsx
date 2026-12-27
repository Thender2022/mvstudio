const faqs = [
  {
    question: "Which package is right for my business?",
    answer:
      "That depends on how your business operates and what you need your website to accomplish. During our complimentary consultation, we'll discuss your goals and recommend the most appropriate package or custom solution. You don't need to make that decision alone.",
  },
  {
    question: "How long will my website take to build?",
    answer:
      "Essential projects typically take 2–3 weeks, Professional projects 3–5 weeks, and Custom projects 5–8 weeks or longer. These are estimates based on scope and complexity. Your delivery timeline begins once we receive the required content, materials, and access.",
  },
  {
    question: "How do project payments work?",
    answer:
      "Our standard payment arrangement is a 40% initial deposit, with at least 80% of the total project cost paid before launch. The remaining 20% is due by the end of the first month after launch. Alternative payment arrangements can be discussed before development begins.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Essential includes one revision round, Professional includes three, and Custom includes five. Each round consists of a consolidated list of feedback and agreed adjustments. New functionality, major redesigns, and other changes outside the original scope are quoted separately.",
  },
  {
    question: "What if I need booking, payments, or e-commerce?",
    answer:
      "Standard booking platforms, payment links, fixed deposits, and similar third-party integrations generally fall within our Professional package. Full e-commerce storefronts, custom booking systems, portals, and more complex operational workflows are individually scoped under Custom.",
  },
  {
    question: "Do I need to provide my own text and images?",
    answer:
      "We provide a content checklist, organize your materials, and include light text editing and image guidance in Essential and Professional projects. Extensive content writing and migrations may require additional pricing. Professional photography, standalone copywriting, and logo or brand design are not services Mila V. Studio currently provides.",
  },
  {
    question: "Are hosting and domain costs included?",
    answer:
      "Hosting, domain registration, and third-party subscriptions are separate from development and monthly support fees. You can pay your providers directly or arrange hosting through MVS, with costs clearly identified before work begins.",
  },
  {
    question: "Will I be able to manage my website after launch?",
    answer:
      "We provide a walkthrough and handoff guide explaining how to manage your website and make basic content updates where supported. Account ownership, access, and ongoing responsibilities are clarified as part of your project agreement.",
  },
  {
    question: "Do I need a monthly care plan?",
    answer:
      "No. Our care plans are completely optional. You can manage your website independently or choose ongoing support starting at $50 per month. Your website development payment obligations remain separate from any monthly support arrangement.",
  },
  {
    question: "How do monthly website updates work?",
    answer:
      "Care Essential includes up to 30 minutes of updates per month, Care Plus includes up to one hour, and Care Partner includes up to two hours. Update requests should be submitted as one consolidated list. Routine requests within your plan's scope and remaining allowance are completed within three business days, with priority turnaround within one business day for Care Partner clients. Complex technical issues may require additional assessment and scheduling.",
  },
  {
    question: "What happens if I need additional updates?",
    answer:
      "Unused monthly update time does not roll over. Additional eligible work and standalone technical assistance are available at $50 per hour, with client approval before additional work begins. Larger development requests, custom features, and work outside your agreed scope are quoted separately before proceeding.",
  },
  {
    question: "Is the initial consultation really free?",
    answer:
      "Absolutely. Our complimentary 20–30 minute consultation is a low-pressure conversation about your business, your goals, and potential digital improvements. There is no obligation to move forward.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-bone px-6 py-[clamp(3.5rem,7vw,6rem)] md:px-10"
    >
      <div className="mx-auto grid max-w-295 grid-cols-1 items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Left — Section introduction */}
        <header>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-espresso/80">
            <span
              aria-hidden="true"
              className="h-px w-8 shrink-0 bg-gold"
            />
            Common Questions
          </p>

          <h2 className="mb-5 text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.025em]">
            A little more clarity.
          </h2>

          <p className="max-w-[38ch] text-[1.05rem] leading-relaxed text-stone">
            Straightforward answers to help you make an informed
            decision about your next digital project.
          </p>
        </header>

        {/* Right — FAQ accordion */}
        <div className="border-t border-espresso/15">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-espresso/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-[0.95rem] font-medium text-espresso transition-colors duration-300 hover:text-stone [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>

                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center border border-gold/50 text-lg font-normal leading-none text-[#947B49] transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="max-w-[65ch] pb-6 pr-8 text-[0.9rem] leading-relaxed text-stone">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}