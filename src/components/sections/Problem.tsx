import {
  AttritionIcon,
  CultureIcon,
  GaugeIcon,
  WarningIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, SectionHeading } from "@/components/Typography";
import { problemIntro, problems } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";
import type { ProblemIcon } from "@/types/content";

/** Keeps JSX out of the content layer: content stores a key, this maps it. */
const icons: Record<ProblemIcon, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  gauge: GaugeIcon,
  attrition: AttritionIcon,
  culture: CultureIcon,
  warning: WarningIcon,
};

/**
 * Names the cost of doing nothing, immediately after the hero asks "at what
 * cost?". Deliberately makes no unsourced statistical claims: the closing note
 * turns that constraint into the pitch for establishing a real baseline.
 */
export function Problem() {
  return (
    <section id={sectionIds.problem} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <Eyebrow>{problemIntro.eyebrow}</Eyebrow>
          <SectionHeading
            className="mt-4"
            text={problemIntro.headline}
            phrase={problemIntro.phrase}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <Reveal key={card.id} delay={index * 80}>
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-shadow duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:shadow-[0_18px_44px_rgba(59,30,119,0.10)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-[19px] leading-[26px]">{card.title}</h3>
                  <p className="mt-3 text-[15px] leading-[24px] text-ink-muted">
                    {card.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mx-auto text-center">
          <p className="mx-auto max-w-[900px] text-[14px] leading-[24px] text-ink-muted italic">
            {problemIntro.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
