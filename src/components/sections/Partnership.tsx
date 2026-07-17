import { BrandLogo } from "@/components/BrandLogo";
import { Cta } from "@/components/Cta";
import { CheckIcon, CollaborationIcon, ExternalLinkIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, SectionHeading } from "@/components/Typography";
import { partners, partnershipIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

/**
 * Explains what The SWL actually is. Until now it appeared only as a logo in
 * the header, with no context for a reader meeting the partnership for the
 * first time.
 */
export function Partnership() {
  return (
    <section id={sectionIds.partnership} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <Eyebrow>{partnershipIntro.eyebrow}</Eyebrow>
          <SectionHeading
            className="mt-4"
            text={partnershipIntro.headline}
            phrase={partnershipIntro.phrase}
          />
        </Reveal>

        <Reveal delay={100} className="relative mt-12">
          {/* The collaboration marker sits between the two cards on desktop,
              and is hidden on stacked layouts where "between" has no meaning. */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-brand-dark shadow-[0_10px_28px_rgba(59,30,119,0.18)] md:flex"
          >
            <CollaborationIcon className="h-7 w-7" />
          </span>

          <div className="grid items-stretch gap-6 md:grid-cols-2">
            {partners.map((partner) => (
              <article
                key={partner.id}
                className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 md:p-9"
              >
                <div className="flex justify-center">
                  <BrandLogo
                    slot={partner.logoSlot}
                    alt={partner.logoAlt}
                    placeholderLabel={partner.name}
                    className="h-14 max-w-[220px]"
                  />
                </div>

                {partner.tagline ? (
                  <p className="mt-4 text-sm text-ink-muted">{partner.tagline}</p>
                ) : null}

                <p className="mt-4 text-[15px] leading-[26px] text-ink">
                  {partner.body}
                </p>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {partner.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-sm leading-[22px] text-ink-muted"
                    >
                      <CheckIcon className="mt-[5px] h-3 w-3 shrink-0 text-brand" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <Cta
                  href={partner.siteHref}
                  external
                  variant="secondary"
                  aria-label={`Visit ${partner.siteLabel}`}
                  className="mt-6 w-fit gap-2 px-5 py-2.5 text-sm"
                >
                  Visit Website
                  <ExternalLinkIcon className="h-4 w-4" />
                </Cta>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-12 max-w-[860px] text-center text-[17px] leading-[28px] text-ink-muted text-balance">
            {partnershipIntro.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
