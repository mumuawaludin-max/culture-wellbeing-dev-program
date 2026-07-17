import { GoldBadge } from "@/components/GoldBadge";
import { CheckIcon } from "@/components/icons";
import type { PillarDetail as PillarDetailData } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * The deep detail block inside a pillar panel. Sits on the dark brand panel, so
 * every colour here is chosen against `--brand-dark`: white and white/80 for
 * text, gold for check marks, brand-light for labels. All verified above the
 * WCAG AA threshold.
 *
 * Each field is optional and renders only when present, so one component covers
 * pillars with very different content shapes.
 */
export function PillarDetail({ detail }: { detail: PillarDetailData }) {
  const { heading, timeline, checklist, groups, modules, chips, note } = detail;

  return (
    <div className="border-t border-white/10 p-7 md:p-10">
      {heading ? (
        <h4 className="max-w-[760px] font-heading text-[17px] leading-[26px] font-bold text-white md:text-lg md:leading-[28px]">
          {heading}
        </h4>
      ) : null}

      {timeline ? (
        <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", heading && "mt-8")}>
          {timeline.map((step) => (
            <li
              key={step.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-light">
                {step.label}
              </p>
              <span
                aria-hidden="true"
                className="my-3 block h-2.5 w-2.5 rounded-full bg-gold"
              />
              <p className="font-heading text-[15px] leading-[22px] font-bold text-white">
                {step.title}
              </p>
              {step.body ? (
                <p className="mt-1 text-[13px] leading-[20px] text-white/70">
                  {step.body}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}

      {checklist ? (
        <div className={cn((heading || timeline) && "mt-8")}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-light">
            {checklist.title}
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {checklist.items.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-[14px] leading-[22px] text-white/80"
              >
                <CheckIcon className="mt-[5px] h-3 w-3 shrink-0 text-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {groups ? (
        <div
          className={cn(
            "grid gap-5 md:grid-cols-2",
            (heading || timeline || checklist) && "mt-8",
          )}
        >
          {groups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h5 className="font-heading text-base font-bold text-white">
                {group.title}
              </h5>
              {group.subtitle ? (
                <p className="mt-1 text-[13px] leading-[20px] text-white/70">
                  {group.subtitle}
                </p>
              ) : null}

              {group.layout === "pills" ? (
                <ul className="mt-5 flex flex-1 flex-wrap gap-2 content-start">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-white/10 px-3 py-1.5 text-[13px] text-white/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-5 flex-1 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[14px] leading-[22px] text-white/80"
                    >
                      <CheckIcon className="mt-[5px] h-3 w-3 shrink-0 text-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {group.note ? (
                <p className="mt-5 text-[13px] leading-[20px] text-white/60 italic">
                  {group.note}
                </p>
              ) : null}

              {group.badge ? (
                <p className="mt-5">
                  <GoldBadge>{group.badge}</GoldBadge>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {modules ? (
        <div
          className={cn(
            "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
            (heading || timeline || checklist || groups) && "mt-8",
          )}
        >
          {modules.map((module) => (
            <article
              key={module.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <h5 className="font-heading text-[15px] leading-[22px] font-bold text-white">
                {module.title}
              </h5>
              <p className="mt-2 text-[13px] leading-[20px] text-white/70">
                {module.body}
              </p>
            </article>
          ))}
        </div>
      ) : null}

      {chips ? (
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-light">
            {chips.label}
          </span>
          {chips.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13px] text-white/85"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}

      {note ? (
        <p className="mt-8 max-w-[820px] text-[13px] leading-[20px] text-white/60 italic">
          {note}
        </p>
      ) : null}
    </div>
  );
}
