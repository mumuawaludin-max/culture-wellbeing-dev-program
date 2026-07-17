"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
};

/**
 * Counts from 0 to `value` the first time it enters the viewport.
 *
 * The ticking figure is written directly to the DOM rather than held in React
 * state, so a 60fps animation costs zero re-renders. The markup ships the final
 * value, which is what stays on screen if JavaScript never runs.
 */
export function CountUp({
  value,
  suffix = "",
  durationMs = 1600,
  className,
}: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const number = numberRef.current;
    if (!root || !number) return;

    const write = (n: number) => {
      number.textContent = `${n}${suffix}`;
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      write(value);
      return;
    }

    let frame = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        // Ease-out cubic, so the number settles rather than stopping dead.
        const eased = 1 - Math.pow(1 - progress, 3);
        write(Math.round(eased * value));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // Already on screen at mount: run now. Observer callbacks are throttled
    // while a tab is backgrounded and may never arrive.
    const rect = root.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      run();
      return () => cancelAnimationFrame(frame);
    }

    write(0);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix, durationMs]);

  return (
    <span ref={rootRef} className={className}>
      {/* Screen readers get the final value, never the intermediate ticks. */}
      <span ref={numberRef} aria-hidden="true">
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
