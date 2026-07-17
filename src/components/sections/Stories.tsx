import { ImageSlot } from "@/components/ImageSlot";
import { QuoteIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Typography";
import { featuredQuote, quotes, storiesIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

export function Stories() {
  return (
    <section id={sectionIds.stories} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <SectionHeading text={storiesIntro.headline} phrase={storiesIntro.phrase} />
        </Reveal>

        {/* Featured quote, with photo. */}
        <Reveal delay={100} className="mt-12">
          <figure className="overflow-hidden rounded-3xl border border-cream-border bg-cream">
            <div className="grid gap-0 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
              <ImageSlot
                slot={featuredQuote.slot}
                alt={featuredQuote.alt}
                ratio="4 / 5"
                className="h-full w-full rounded-none"
              />

              <div className="flex flex-col justify-center p-7 md:p-12">
                <QuoteIcon className="h-6 w-8 text-gold" />
                <blockquote className="mt-6 font-heading text-[19px] leading-[30px] md:text-[24px] md:leading-[36px] font-semibold text-brand-dark text-balance">
                  {featuredQuote.quote}
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-brand-dark">
                    {featuredQuote.name}
                  </p>
                  {featuredQuote.role ? (
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {featuredQuote.role}
                    </p>
                  ) : null}
                </figcaption>
              </div>
            </div>
          </figure>
        </Reveal>

        {/* Supporting quotes. */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {quotes.map((item, index) => (
            <Reveal key={item.quote} delay={140 + index * 60}>
              <figure className="flex h-full flex-col rounded-3xl border border-cream-border bg-cream p-7">
                <QuoteIcon className="h-5 w-7 text-gold" />
                <blockquote className="mt-5 flex-1 text-[15px] leading-[26px] text-ink">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-brand-dark">
                    {item.name}
                  </p>
                  {item.role ? (
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {item.role}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
