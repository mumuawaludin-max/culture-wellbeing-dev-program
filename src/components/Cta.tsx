import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  /** External links open in a new tab and get rel protection. */
  external?: boolean;
  /** Needed whenever the visible label repeats across buttons (e.g. two
   *  cards both labelled "Visit Website") and needs a distinct accessible name. */
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-4 text-base font-semibold " +
  "transition-[color,background-color,border-color,box-shadow,transform] duration-500 " +
  "ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-brand";

const variants = {
  primary:
    "bg-brand text-white hover:bg-brand-dark hover:shadow-[0_10px_28px_rgba(108,43,217,0.28)]",
  secondary:
    "border border-brand text-brand bg-transparent hover:bg-brand-soft",
} as const;

export function Cta({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  "aria-label": ariaLabel,
}: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn(base, variants[variant], className)}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
