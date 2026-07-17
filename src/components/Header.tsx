"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { Cta } from "@/components/Cta";
import { cn } from "@/lib/utils";
import { sectionIds, siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "Program", href: `#${sectionIds.pillars}` },
  { label: "Benefits", href: `#${sectionIds.benefits}` },
  { label: "Stories", href: `#${sectionIds.stories}` },
  { label: "Packages", href: `#${sectionIds.packages}` },
  { label: "FAQ", href: `#${sectionIds.faq}` },
];

/**
 * Floating pill header, following the reference layout: a rounded frosted card
 * inset from the viewport edges rather than a full-width bar, with the brand
 * mark and nav grouped on the left and the action on the right.
 *
 * The frosted treatment reuses the reference site's own recipe: white at 70%
 * over a 50px backdrop blur, 20px radius.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 pt-4">
      <div className="container-page">
        <div
          className={cn(
            "flex h-16 items-center justify-between gap-4 rounded-[20px] px-5 lg:h-20 lg:px-10",
            "bg-white/70 backdrop-blur-[50px]",
            "transition-shadow duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
            scrolled
              ? "shadow-[0_10px_34px_rgba(31,41,51,0.13)]"
              : "shadow-[0_2px_12px_rgba(31,41,51,0.05)]",
          )}
        >
          {/* Left group: brand lockup sits directly beside the nav.
              The two logos are capped with max-w on mobile: real logo files
              rarely land on the exact ratio guessed ahead of time, and without
              a cap a wide replacement file can push the lockup into the CTA. */}
          <div className="flex min-w-0 items-center gap-4 lg:gap-8 xl:gap-14">
            <a
              href={`#${sectionIds.hero}`}
              aria-label="Fammi and The SWL home"
              className="flex shrink-0 items-center gap-2 lg:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <BrandLogo
                slot="logo-fammi"
                alt="Fammi.ly, educational and wellbeing partner"
                placeholderLabel="Fammi"
                className="h-6 max-w-[76px] lg:h-8 lg:max-w-[140px]"
              />
              <span
                aria-hidden="true"
                className="h-6 w-px shrink-0 bg-ink/15 lg:h-8"
              />
              <BrandLogo
                slot="logo-swl"
                alt="the SWL.org"
                placeholderLabel="SWL"
                className="h-5 max-w-[64px] lg:h-7 lg:max-w-[120px]"
              />
            </a>

            <nav aria-label="Main navigation" className="hidden lg:block">
              <ul className="flex items-center gap-8 xl:gap-10">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[15px] font-semibold whitespace-nowrap text-ink transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Cta
            href={siteConfig.whatsappUrl}
            external
            className="shrink-0 px-4 py-2.5 text-sm lg:px-5 lg:py-3 lg:text-[15px]"
          >
            {/* Shortened below sm: the full label plus two logos doesn't fit
                a 375px card without either becoming illegible or overlapping. */}
            <span className="sm:hidden">Talk to Us</span>
            <span className="hidden sm:inline">Schedule a Discussion</span>
          </Cta>
        </div>
      </div>
    </header>
  );
}
