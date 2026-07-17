import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { Highlight } from "@/components/Typography";
import { closing } from "@/content/landing";
import { sectionIds, siteConfig } from "@/lib/site-config";

export function ClosingCta() {
  return (
    <section id={sectionIds.contact} className="mb-14 lg:mb-20">
      <div className="container-page">
        <Reveal className="rounded-3xl bg-brand-dark px-6 py-16 text-center md:px-12 md:py-20">
          <h2 className="mx-auto max-w-[880px] text-[28px] leading-[36px] md:text-[40px] md:leading-[50px] tracking-[-0.01em] text-white text-balance">
            <Highlight
              text={closing.headline}
              phrase={closing.phrase}
              phraseClassName="text-brand-light"
            />
          </h2>

          <p className="mx-auto mt-6 max-w-[620px] text-[15px] leading-[26px] md:text-[17px] md:leading-[28px] text-white/75">
            {closing.subcopy}
          </p>

          <div className="mt-9 flex justify-center">
            <Cta
              href={siteConfig.whatsappUrl}
              external
              className="bg-white text-brand-dark hover:bg-brand-soft hover:text-brand-dark"
            >
              {closing.cta}
            </Cta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
