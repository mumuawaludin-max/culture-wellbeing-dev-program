"use client";

import { useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Stagger in ms, applied as transition-delay. */
  delay?: number;
  as?: ElementType;
  id?: string;
};

/**
 * Fades and lifts children into place the first time they enter the viewport.
 *
 * `data-revealed` is written straight to the DOM rather than held in React
 * state: it is a purely visual flag with no bearing on rendered output, so
 * routing it through state would only cost an extra render per element.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reveal = () => {
      node.dataset.revealed = "true";
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      reveal();
      return;
    }

    // Already on screen at mount: reveal straight away. Observer callbacks are
    // throttled while a tab is backgrounded, so waiting on one here can leave
    // above-the-fold content stuck at opacity 0.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn("reveal", className)}
      data-revealed="false"
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
