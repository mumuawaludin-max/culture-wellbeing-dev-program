import { BrandLogo } from "@/components/BrandLogo";

const MARQUEE_LOGOS = Array.from({ length: 15 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { slot: `marquee-${n}`, label: `Partner ${i + 1}` };
});

/**
 * Continuously scrolling row of partner logos. The list is rendered twice in
 * one flex track; `animate-marquee` (globals.css) scrolls it by exactly -50%,
 * so the second copy lines up seamlessly where the first started, no visible
 * loop point. `prefers-reduced-motion` freezes it via the sitewide universal
 * override, same as every other animation on the page.
 *
 * Dummy placeholders for now (marquee-01..15.png): swap in real partner logos
 * at the same filenames whenever they're ready.
 */
export function LogoMarquee() {
  const track = [...MARQUEE_LOGOS, ...MARQUEE_LOGOS];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max items-center gap-12 animate-marquee">
        {track.map((logo, index) => (
          <BrandLogo
            key={`${logo.slot}-${index}`}
            slot={logo.slot}
            alt={`${logo.label} logo`}
            placeholderLabel={logo.label}
            className="h-14 max-w-[190px] shrink-0"
          />
        ))}
      </div>
    </div>
  );
}
