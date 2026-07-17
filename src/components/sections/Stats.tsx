import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { Highlight } from "@/components/Typography";
import { stats, statsIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

/**
 * Dark panel, so the brand gold (#D9A406) can carry the figures at an
 * accessible contrast. Gold on the cream surface measures 2.13:1 and fails
 * WCAG AA even for large text; on --brand-dark it measures 5.65:1.
 */
export function Stats() {
  return (
    <section id={sectionIds.stats} className="mb-14 lg:mb-20">
      <div className="container-page">
        <div className="rounded-3xl bg-brand-dark px-6 py-14 md:px-12 md:py-16">
          <Reveal className="mx-auto max-w-[860px] text-center">
            <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[50px] tracking-[-0.01em] text-white text-balance">
              <Highlight
                text={statsIntro.headline}
                phrase={statsIntro.phrase}
                phraseClassName="text-brand-light"
              />
            </h2>
          </Reveal>

          <Reveal delay={100} className="mt-12">
            {/* Four blocks since the 90% client satisfaction figure was added:
                2x2 on tablet, one row of four on desktop. */}
            <dl className="grid grid-cols-1 gap-9 text-center md:grid-cols-2 md:gap-10 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="contents">
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-heading text-[56px] leading-[64px] md:text-[68px] md:leading-[76px] font-extrabold tracking-[-0.02em] text-gold"
                    />
                    <p
                      aria-hidden="true"
                      className="mt-4 max-w-[300px] text-[15px] leading-[24px] text-white/75"
                    >
                      {stat.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
