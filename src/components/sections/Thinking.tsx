import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Typography";
import { thinking, thinkingIntro } from "@/content/landing";
import { sectionIds } from "@/lib/site-config";

export function Thinking() {
  return (
    <section id={sectionIds.thinking} className="mb-14 md:mb-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-[860px] text-center">
          <SectionHeading text={thinkingIntro.headline} phrase={thinkingIntro.phrase} />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {thinking.map((card, index) => (
            <Reveal key={card.id} delay={index * 80}>
              <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-shadow duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:shadow-[0_18px_44px_rgba(59,30,119,0.10)]">
                <ImageSlot
                  slot={card.slot}
                  alt={card.alt}
                  ratio="1 / 1"
                  className="mb-6 w-20 rounded-2xl"
                />
                <p className="text-[15px] leading-[26px] text-ink">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
