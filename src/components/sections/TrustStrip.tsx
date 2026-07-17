"use client";

import { useRef } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Typography";
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from "@/components/icons";
import { collaborations, trust } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

/**
 * Horizontally-scrolling slider of curated award/collaboration cards.
 *
 * Built on native CSS scroll-snap rather than a carousel library: the track is
 * a plain overflow-x-auto flex row, arrow buttons nudge it by one card width,
 * and touch/trackpad users can drag-scroll it directly. `scroll-behavior`
 * (used by the smooth scroll below) already respects `prefers-reduced-motion`
 * globally via globals.css.
 */
export function TrustStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = 24;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section id={sectionIds.trust} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <SectionHeading text={trust.headline} phrase={trust.phrase} />
          <p className="mx-auto mt-5 max-w-[720px] text-[15px] leading-[24px] md:text-base md:leading-[26px] text-ink-muted">
            {trust.subcopy}
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <LogoMarquee />
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-heading text-lg font-bold text-brand-dark">
              {trust.sliderHeading}
            </h3>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => scrollByCard(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-colors duration-300 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => scrollByCard(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink transition-colors duration-300 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {collaborations.map((card) => (
              <article
                key={card.id}
                className="flex w-[320px] shrink-0 snap-start flex-col rounded-3xl border border-border bg-card p-6 sm:w-[360px]"
              >
                {card.logoSlot ? (
                  <BrandLogo
                    slot={card.logoSlot}
                    alt={card.logoAlt ?? card.title}
                    placeholderLabel={card.logoAlt ?? card.title}
                    className="h-7"
                  />
                ) : (
                  <QuoteIcon className="h-5 w-7 text-gold" />
                )}

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {card.tag}
                </p>
                <h4 className="mt-2 font-heading text-[17px] leading-[24px] text-brand-dark">
                  {card.title}
                </h4>

                {card.awards ? (
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {card.awards.map((award) => (
                      <li
                        key={`${award.year}-${award.name}`}
                        className="flex gap-3 text-sm leading-[20px] text-ink"
                      >
                        <span className="shrink-0 font-semibold text-gold">
                          {award.year}
                        </span>
                        <span>{award.name}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {card.quote ? (
                  <>
                    <blockquote className="mt-4 flex-1 text-sm leading-[22px] text-ink">
                      {card.quote}
                    </blockquote>
                    <p className="mt-4 text-sm font-semibold text-brand-dark">
                      {card.quoteName}
                    </p>
                    <p className="text-xs text-ink-muted">{card.quoteRole}</p>
                  </>
                ) : null}

                {card.body ? (
                  <p className="mt-4 flex-1 text-sm leading-[22px] text-ink">
                    {card.body}
                  </p>
                ) : null}

                {card.stats ? (
                  <div className="mt-5 flex gap-5 border-t border-border pt-4">
                    {card.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-heading text-xl font-extrabold text-gold">
                          {stat.value}
                        </p>
                        <p className="mt-0.5 text-xs leading-[16px] text-ink-muted">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
