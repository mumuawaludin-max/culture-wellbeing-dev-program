import { ChevronDownIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Typography";
import { faqIntro, faqs } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

/**
 * Built on native details/summary, so keyboard support (Tab to focus, Enter or
 * Space to toggle) and screen-reader semantics come from the platform and work
 * with JavaScript disabled.
 */
export function Faq() {
  return (
    <section id={sectionIds.faq} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[820px] text-center">
          <SectionHeading text={faqIntro.headline} />
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-12 max-w-[820px]">
          <ul className="divide-y divide-border border-y border-border">
            {faqs.map((item) => (
              <li key={item.question}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                    <h3 className="font-heading text-[17px] leading-[26px] md:text-[19px] md:leading-[28px] font-bold text-brand-dark transition-colors duration-300 group-hover:text-brand">
                      {item.question}
                    </h3>
                    <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-open:-rotate-180" />
                  </summary>
                  <p className="max-w-[680px] pb-6 text-[15px] leading-[26px] text-ink-muted">
                    {item.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
