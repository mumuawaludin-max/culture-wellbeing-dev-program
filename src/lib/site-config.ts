/**
 * Single source of truth for contact destinations. Every CTA on the page
 * reads from here, so editing these values updates the whole site.
 */
const whatsappNumber = "628111945700"; // Verified by the user.
const whatsappMessage =
  "Hello Fammi, I would like to schedule a 30-minute discussion about the Culture and Wellbeing Development Program.";

export const siteConfig = {
  company: "PT Fammi Edutech Indonesia",
  city: "Bandung",
  contactEmail: "henny.irniawan@fammi.ly",
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  /**
   * Absolute base for Open Graph image URLs. "fammi.id" was a placeholder
   * that never resolved, which silently broke every link preview (WhatsApp,
   * Slack, etc. all fetch og:image from this base). Falls back to the live
   * Vercel URL; override with NEXT_PUBLIC_SITE_URL once a custom domain is
   * attached, so this line does not need to change again.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://culture-wellbeing-dev-program.vercel.app",
} as const;

export const sectionIds = {
  hero: "hero",
  problem: "problem",
  trust: "trusted",
  partnership: "partnership",
  pillars: "program",
  benefits: "benefits",
  stats: "track-record",
  stories: "stories",
  thinking: "how-we-think",
  packages: "packages",
  faq: "faq",
  contact: "contact",
} as const;
