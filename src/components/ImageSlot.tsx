"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type ImageSlotName =
  | "IMG-HERO"
  | "IMG-PILAR-1"
  | "IMG-PILAR-2"
  | "IMG-PILAR-3"
  | "IMG-PILAR-4"
  | "IMG-PILAR-5"
  | "IMG-KARTU-PESERTA"
  | "IMG-KARTU-LEADER"
  | "IMG-KARTU-PIMPINAN"
  | "IMG-KARTU-HR"
  | "IMG-THINK-1"
  | "IMG-THINK-2"
  | "IMG-THINK-3"
  | "IMG-TESTI-UTAMA"
  | "IMG-OG";

/** Tried in order, so no one has to convert their files to match. */
export const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp"] as const;

type Props = {
  slot: ImageSlotName;
  /** Indonesian alt text. Required: it ships to production with the real image. */
  alt: string;
  /** CSS aspect-ratio, e.g. "3 / 2". */
  ratio: string;
  className?: string;
  imageClassName?: string;
  /** Set on above-the-fold images. Skips lazy-loading so the hero, which is the
   *  page's largest paint, is fetched immediately rather than after layout. */
  priority?: boolean;
};

/**
 * Renders `public/images/<slot>.<ext>` once that file exists, and a labelled
 * colour block until then. Dropping the image into the folder is the only step
 * needed; no code change required.
 */
export function ImageSlot({
  slot,
  alt,
  ratio,
  className,
  imageClassName,
  priority = false,
}: Props) {
  const [attempt, setAttempt] = useState(0);
  const exhausted = attempt >= IMAGE_EXTENSIONS.length;
  const src = exhausted
    ? undefined
    : `/images/${slot.toLowerCase()}.${IMAGE_EXTENSIONS[attempt]}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-brand-soft",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {exhausted ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center border border-dashed border-brand/25 bg-brand-soft"
        >
          <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-[0.14em] text-brand/70">
            {slot}
          </span>
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={src}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setAttempt((a) => a + 1)}
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      )}
      {exhausted ? <span className="sr-only">{alt}</span> : null}
    </div>
  );
}
