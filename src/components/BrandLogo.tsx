"use client";

import { useState } from "react";
import { IMAGE_EXTENSIONS } from "@/components/ImageSlot";
import { cn } from "@/lib/utils";

type Props = {
  /** e.g. "logo-fammi" -> public/images/logos/logo-fammi.png */
  slot: string;
  alt: string;
  className?: string;
  /** Shown while the file is missing. Keep short: it renders at logo height. */
  placeholderLabel: string;
};

/**
 * Wordmark/logo lockup for chrome (header, footer, cover credit line), not for
 * photographic content. Deliberately height-locked with `object-contain`
 * rather than a fixed aspect-ratio box: real logo files rarely land on exactly
 * the ratio guessed ahead of time, and `object-cover` would crop a wordmark's
 * edges instead of just letterboxing it.
 */
export function BrandLogo({ slot, alt, className, placeholderLabel }: Props) {
  const [attempt, setAttempt] = useState(0);
  const exhausted = attempt >= IMAGE_EXTENSIONS.length;
  const src = exhausted
    ? undefined
    : `/images/logos/${slot}.${IMAGE_EXTENSIONS[attempt]}`;

  if (exhausted) {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-md border border-dashed border-brand/25 bg-brand-soft px-2 text-xs font-semibold tracking-wide text-brand/70",
          className,
        )}
      >
        {placeholderLabel}
      </span>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      key={src}
      src={src}
      alt={alt}
      loading="eager"
      onError={() => setAttempt((a) => a + 1)}
      className={cn("w-auto object-contain", className)}
    />
  );
}
