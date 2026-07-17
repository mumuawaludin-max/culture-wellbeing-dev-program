"use client";

import { useEffect, useRef, useState } from "react";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Typography";
import { benefits, benefitsIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Sticky offset, matching the header height plus breathing room. */
const STICKY_TOP = 112;
/** Scroll distance that advances the panel by one card. */
const STEP = 260;

/**
 * Pinned scrollytelling block, following the reference's "benefits" section.
 *
 * The panel pins while the page scrolls past it. During the pin the text column
 * auto-advances inside a fixed-height window with `overflow-hidden`, and the
 * image column cross-fades to match. Image sits left, copy right, 70px apart,
 * on a 1156:900 image ratio, all taken from the reference.
 *
 * The reference drives this with GSAP ScrollTrigger and a pin-spacer. This uses
 * CSS `position: sticky` for the pin, which gives the same result without
 * pulling in an animation library.
 *
 * Below `lg` it degrades to a plain stacked list.
 */
export function Benefits() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const distance = track.offsetHeight - panel.offsetHeight;
      if (distance <= 0) return;
      const scrolled = STICKY_TOP - track.getBoundingClientRect().top;
      const progress = Math.min(Math.max(scrolled / distance, 0), 1);
      // floor, not round: round would give the first card half the scroll
      // range of the others. This splits the runway into equal bands.
      setActive(
        Math.min(benefits.length - 1, Math.floor(progress * benefits.length)),
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id={sectionIds.benefits} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <SectionHeading
            text={benefitsIntro.headline}
            phrase={benefitsIntro.phrase}
          />
        </Reveal>

        {/* Desktop: pinned panel with an auto-advancing copy column. */}
        <div ref={trackRef} className="relative mt-12 hidden lg:block">
          <div ref={panelRef} className="sticky" style={{ top: STICKY_TOP }}>
            {/* items-start is load-bearing: with the default stretch, the image
                column's aspect-ratio would derive its width from the stretched
                row height and overflow its own grid track. */}
            <div className="grid grid-cols-2 items-start gap-x-[70px]">
              {/* Image column. Its 1156:900 ratio sets the panel height. */}
              <div className="relative aspect-[1156/900]">
                {benefits.map((card, index) => (
                  <div
                    key={card.id}
                    aria-hidden={index !== active}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]",
                      index === active
                        ? "opacity-100"
                        : "pointer-events-none opacity-0",
                    )}
                  >
                    <ImageSlot
                      slot={card.slot}
                      alt={card.alt}
                      ratio="1156 / 900"
                      className="h-full w-full rounded-3xl shadow-[0_24px_60px_rgba(59,30,119,0.12)]"
                    />
                  </div>
                ))}
              </div>

              {/* Copy window. Carries the same ratio as the image column, and
                  both columns are equal width, so the two line up in height
                  without either depending on the other. Two cards are visible,
                  so translating 50% of this box advances exactly one. */}
              <div className="aspect-[1156/900] overflow-hidden">
                <div
                  className="h-full transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{ transform: `translateY(-${active * 50}%)` }}
                >
                  {benefits.map((card, index) => (
                    <div
                      key={card.id}
                      className={cn(
                        "flex h-1/2 flex-col justify-center border-t border-border/70 pr-6 transition-opacity duration-500",
                        index === active ? "opacity-100" : "opacity-35",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "block h-1 w-10 rounded-full transition-colors duration-500",
                          index === active ? "bg-brand" : "bg-border",
                        )}
                      />
                      <h3 className="mt-4 text-[30px] leading-[40px]">
                        {card.role}
                      </h3>
                      <p className="mt-4 max-w-[520px] text-base leading-[26px] text-ink-muted">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Scroll runway: the distance the panel stays pinned for.
              This has to be a real box in the flow, not padding on the track.
              A sticky element is constrained to its parent's CONTENT box, and
              padding sits outside that, so padding would leave the panel with
              nowhere to travel and it would never pin at all. */}
          <div
            aria-hidden="true"
            style={{ height: (benefits.length - 1) * STEP }}
          />
        </div>

        {/* Mobile: plain stacked list. */}
        <div className="mt-10 lg:hidden">
          {benefits.map((card) => (
            <div
              key={card.id}
              className="border-t border-border/70 py-8 first:border-t-0 first:pt-0"
            >
              <ImageSlot
                slot={card.slot}
                alt={card.alt}
                ratio="1156 / 900"
                className="mb-6 rounded-2xl"
              />
              <h3 className="text-[22px] leading-[30px]">{card.role}</h3>
              <p className="mt-3 text-[15px] leading-[24px] text-ink-muted">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
