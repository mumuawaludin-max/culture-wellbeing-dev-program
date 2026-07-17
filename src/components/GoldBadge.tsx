import { cn } from "@/lib/utils";

/**
 * Small gold pill used for standout labels ("Most Recommended", "Anonymized
 * and Role-Based"). Extracted after Packages and PillarDetail each hand-rolled
 * a near-identical badge with slightly different padding.
 */
export function GoldBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-brand-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}
