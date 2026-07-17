import type { ImageSlotName } from "@/components/ImageSlot";

/** A titled block of related points inside a pillar's detail. */
export type PillarGroup = {
  title: string;
  subtitle?: string;
  items: string[];
  /** `pills` for short labels, `list` for full phrases. Defaults to `list`. */
  layout?: "pills" | "list";
  badge?: string;
  note?: string;
};

export type PillarModule = {
  title: string;
  body: string;
};

export type PillarTimelineStep = {
  label: string;
  title: string;
  body?: string;
};

/**
 * Deep detail for a pillar, rendered below the summary inside the same panel.
 * Every field is optional: each pillar uses only the shapes its content needs.
 * Render order is fixed (heading, timeline, checklist, groups, modules, chips,
 * note), which suits every pillar's natural reading order.
 */
export type PillarDetail = {
  heading?: string;
  checklist?: { title: string; items: string[] };
  groups?: PillarGroup[];
  modules?: PillarModule[];
  timeline?: PillarTimelineStep[];
  chips?: { label: string; items: string[] };
  note?: string;
};

export type Pillar = {
  id: string;
  /** Short label shown in the tab pill. */
  tab: string;
  title: string;
  body: string;
  slot: ImageSlotName;
  alt: string;
  detail?: PillarDetail;
};

export type BenefitCard = {
  id: string;
  role: string;
  body: string;
  slot: ImageSlotName;
  alt: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Quote = {
  quote: string;
  name: string;
  role: string;
};

export type FeaturedQuote = Quote & {
  slot: ImageSlotName;
  alt: string;
};

export type ThinkingCard = {
  id: string;
  body: string;
  slot: ImageSlotName;
  alt: string;
};

/** A single line item inside the CollaborationCard "award-list" variant. */
export type CollaborationAward = {
  year: string;
  name: string;
};

export type CollaborationStat = {
  value: string;
  label: string;
};

export type CollaborationCard = {
  id: string;
  tag: string;
  title: string;
  /** Either a short descriptive paragraph, or a testimonial quote, never both. */
  body?: string;
  quote?: string;
  quoteName?: string;
  quoteRole?: string;
  awards?: CollaborationAward[];
  stats?: CollaborationStat[];
  /** Partner logo shown on the card. Omit for cards without one primary partner. */
  logoSlot?: string;
  logoAlt?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

/** Icon key, resolved to a component in the Problem section. */
export type ProblemIcon = "gauge" | "attrition" | "culture" | "warning";

export type ProblemCard = {
  id: string;
  icon: ProblemIcon;
  title: string;
  body: string;
};

export type PackageTier = {
  id: string;
  /** e.g. "Package 1" */
  label: string;
  name: string;
  /** e.g. "Everything in Package 1, plus:" */
  inherits?: string;
  items: string[];
  bestFor: string;
  /** Marks the recommended tier: brand border plus a badge. */
  featured?: boolean;
  badge?: string;
};

export type PartnerCard = {
  id: string;
  name: string;
  tagline?: string;
  body: string;
  points: string[];
  siteLabel: string;
  siteHref: string;
  logoSlot: string;
  logoAlt: string;
};
