import { footer } from "@/content/landing";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-muted">
      <div className="container-page py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <p className="font-heading text-base font-bold text-brand-dark">
            {siteConfig.company}, {siteConfig.city}
          </p>

          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-[15px] font-semibold text-brand transition-colors duration-300 hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {siteConfig.contactEmail}
          </a>
        </div>

        <p className="mt-6 max-w-[720px] text-[13px] leading-[22px] text-ink-muted">
          {footer.privacy}
        </p>

        <p className="mt-8 text-[13px] text-ink-muted/80">{footer.copyright}</p>
      </div>
    </footer>
  );
}
