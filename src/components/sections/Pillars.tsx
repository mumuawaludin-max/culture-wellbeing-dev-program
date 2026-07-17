"use client";

import { useRef, useState } from "react";
import { ImageSlot } from "@/components/ImageSlot";
import { PillarDetail } from "@/components/PillarDetail";
import { Reveal } from "@/components/Reveal";
import { Lead, SectionHeading } from "@/components/Typography";
import { pillars, pillarsIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Tabbed carousel mirroring the reference layout: a row of pills above a single
 * content panel. Panels alternate the image side to keep the text/image rhythm.
 * Implements the WAI-ARIA tabs pattern with roving tabindex.
 */
export function Pillars() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const next = (index + pillars.length) % pillars.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab(active + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab(active - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(pillars.length - 1);
        break;
    }
  };

  return (
    <section id={sectionIds.pillars} className="mb-14 lg:mb-20 overflow-hidden">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <SectionHeading text={pillarsIntro.headline} phrase={pillarsIntro.phrase} />
          <Lead className="mt-5">{pillarsIntro.intro}</Lead>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div
            role="tablist"
            aria-label="The program pillars"
            onKeyDown={onKeyDown}
            className="flex flex-wrap justify-center gap-2 lg:flex-nowrap"
          >
            {pillars.map((pillar, index) => {
              const selected = index === active;
              return (
                <button
                  key={pillar.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  role="tab"
                  id={`pilar-tab-${pillar.id}`}
                  aria-selected={selected}
                  aria-controls={`pilar-panel-${pillar.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={cn(
                    "rounded-[10px] border px-4 py-3 text-sm font-semibold whitespace-nowrap",
                    "transition-[color,background-color,border-color] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-transparent bg-surface-muted text-ink hover:border-brand/30 hover:text-brand",
                  )}
                >
                  {pillar.tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* The reference caps this panel at 887px against a 1256px container.
            Scaled to our 1440px container to hold the same proportion. */}
        <Reveal delay={160} className="mx-auto mt-10 max-w-[1017px]">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.id}
              role="tabpanel"
              id={`pilar-panel-${pillar.id}`}
              aria-labelledby={`pilar-tab-${pillar.id}`}
              hidden={index !== active}
            >
              <div className="overflow-hidden rounded-3xl bg-brand-dark">
                <div className="grid items-center gap-0 md:grid-cols-2">
                  <div
                    className={cn(
                      "p-7 md:p-10",
                      // Alternate which side the image sits on.
                      index % 2 === 1 ? "md:order-2" : "md:order-1",
                    )}
                  >
                    <h3 className="text-[22px] leading-[30px] md:text-[30px] md:leading-[40px] text-white text-balance">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[24px] md:text-base md:leading-[26px] text-white/80">
                      {pillar.body}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "h-full",
                      index % 2 === 1 ? "md:order-1" : "md:order-2",
                    )}
                  >
                    {/* w-full pins the width to the grid cell. Without it,
                        h-full plus aspect-ratio derives width from height and
                        the image overflows the panel. */}
                    <ImageSlot
                      slot={pillar.slot}
                      alt={pillar.alt}
                      ratio="3 / 2"
                      className="h-full w-full rounded-none md:min-h-[320px]"
                    />
                  </div>
                </div>

                {pillar.detail ? <PillarDetail detail={pillar.detail} /> : null}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
