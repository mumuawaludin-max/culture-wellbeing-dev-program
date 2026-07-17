import { BrandLogo } from "@/components/BrandLogo";
import { Cta } from "@/components/Cta";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Highlight, Lead } from "@/components/Typography";
import { hero } from "@/content/landing";
import { sectionIds, siteConfig } from "@/lib/site-config";

/**
 * Overlay hero, following the reference layout: one full-bleed landscape image
 * fills a near-full-width rounded block, with the copy and actions sitting on
 * top of it rather than beside it.
 *
 * Geometry is taken from the reference: mx-5 gutters, 40px radius, 278px top /
 * 256px bottom padding, headline capped at 491px.
 *
 * The section is pulled up by the header's height so the floating header card
 * overlays this block.
 */
export function Hero() {
  return (
    <section
      id={sectionIds.hero}
      className="relative -mt-20 lg:-mt-24 lg:pt-5 mb-14 lg:mb-20"
    >
      {/* Top padding runs below the reference's 278px: the Indonesian headline
          is markedly longer than the original English, so the block would
          otherwise overshoot the viewport. */}
      <div className="relative overflow-hidden pt-32 pb-36 md:pt-40 md:pb-64 lg:mx-5 lg:rounded-[40px] lg:pt-56">
        <ImageSlot
          slot="IMG-HERO"
          alt={hero.alt}
          ratio="5 / 3"
          priority
          className="absolute inset-0 h-full w-full rounded-none"
          imageClassName="object-top"
        />

        {/* Legibility scrim. The reference runs black text straight onto its
            photo because that image is washed out on the left; ours is
            generated, so this guarantees the copy stays readable regardless of
            what lands behind it. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white/30 md:bg-gradient-to-r md:from-white/95 md:via-white/70 md:to-transparent"
        />

        <div className="container-page relative">
          {/* Widened from the reference's 491px/520px text column to absorb the
              longer Indonesian copy without adding a fourth headline line. */}
          <Reveal className="max-w-[600px]">
            {/* Cover-page credit line: names the intended recipient, a
                standard convention on B2B pitch decks. Sized up from the
                original 12px text / 20px logo, which read as an afterthought
                rather than a credit a VP audience should register at a glance. */}
            <div className="mb-6 flex items-center gap-5">
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Exclusively Prepared for
              </span>
              <BrandLogo
                slot="logo-pertamina"
                alt="PT Pertamina Hulu Energi"
                placeholderLabel="Pertamina"
                className="h-9"
              />
            </div>

            <Eyebrow>{hero.eyebrow}</Eyebrow>

            <h1 className="mt-5 max-w-[580px] text-[34px] leading-[42px] tracking-[-0.02em] text-balance md:text-[52px] md:leading-[62px]">
              <Highlight text={hero.headline} phrase={hero.phrase} />
            </h1>

            <Lead className="mt-6 text-ink">{hero.subheadline}</Lead>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Cta href={siteConfig.whatsappUrl} external>
                {hero.primaryCta}
              </Cta>
              <Cta
                href={`#${sectionIds.pillars}`}
                variant="secondary"
                className="bg-white/70 backdrop-blur-sm"
              >
                {hero.secondaryCta}
              </Cta>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
