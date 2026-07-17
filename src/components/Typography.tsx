import { cn } from "@/lib/utils";

/**
 * Emphasises one phrase inside a headline by colouring it brand purple.
 * This replaces the reference site's italic-phrase technique.
 *
 * On dark panels pass `phraseClassName="text-brand-light"`; the default purple
 * does not carry enough contrast against `--brand-dark`.
 */
export function Highlight({
  text,
  phrase,
  phraseClassName,
}: {
  text: string;
  phrase: string;
  phraseClassName?: string;
}) {
  const index = text.indexOf(phrase);
  if (index === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, index)}
      <span className={cn("text-brand", phraseClassName)}>{phrase}</span>
      {text.slice(index + phrase.length)}
    </>
  );
}

/** Section headline. Type scale mirrors the reference grid: 40px/50px desktop. */
export function SectionHeading({
  text,
  phrase,
  className,
  as: Tag = "h2",
}: {
  text: string;
  phrase?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className={cn(
        "text-[28px] leading-[36px] md:text-[40px] md:leading-[50px] tracking-[-0.01em] text-balance",
        className,
      )}
    >
      {phrase ? <Highlight text={text} phrase={phrase} /> : text}
    </Tag>
  );
}

/** Small uppercase label above a headline. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[11px] md:text-xs font-semibold uppercase tracking-[0.16em] text-brand",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Lead paragraph: 20px/28px, per the reference type scale. */
export function Lead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[17px] leading-[26px] md:text-[20px] md:leading-[28px] text-ink-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
