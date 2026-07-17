import { GoldBadge } from "@/components/GoldBadge";
import { CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Lead, SectionHeading } from "@/components/Typography";
import { packages, packagesIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Scope tiers, deliberately without prices: the brief rules out naming a
 *  figure on the page. */
export function Packages() {
  return (
    <section id={sectionIds.packages} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <Eyebrow>{packagesIntro.eyebrow}</Eyebrow>
          <SectionHeading
            className="mt-4"
            text={packagesIntro.headline}
            phrase={packagesIntro.phrase}
          />
          <Lead className="mt-5">{packagesIntro.subcopy}</Lead>
        </Reveal>

        {/* items-start keeps the featured card's badge from stretching the row. */}
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {packages.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 80}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl bg-card p-7 md:p-8",
                  tier.featured
                    ? "border-2 border-brand shadow-[0_18px_44px_rgba(59,30,119,0.12)]"
                    : "border border-border",
                )}
              >
                {tier.badge ? (
                  <GoldBadge className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    {tier.badge}
                  </GoldBadge>
                ) : null}

                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {tier.label}
                </p>
                <h3 className="mt-1.5 text-[22px] leading-[30px]">{tier.name}</h3>

                {tier.inherits ? (
                  <p className="mt-5 text-sm font-semibold text-brand">
                    {tier.inherits}
                  </p>
                ) : null}

                <ul className={cn("flex-1 space-y-3", tier.inherits ? "mt-3" : "mt-6")}>
                  {tier.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-[22px] text-ink"
                    >
                      <CheckIcon className="mt-[5px] h-3 w-3 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-border pt-5 text-xs leading-[18px] text-ink-muted">
                  <span className="font-semibold text-ink">Best for:</span>{" "}
                  {tier.bestFor}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
