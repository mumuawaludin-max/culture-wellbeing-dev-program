type IconProps = React.SVGProps<SVGSVGElement>;

export function QuoteIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M0 24V13.2C0 5.9 4.2 1.5 12 0v5.1c-3.9 1-5.8 3.2-5.7 6.6H12V24H0Zm20 0V13.2C20 5.9 24.2 1.5 32 0v5.1c-3.9 1-5.8 3.2-5.7 6.6H32V24H20Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const satisfies IconProps;

/** Falling gauge needle: performance degradation. */
export function GaugeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M3.5 17a9 9 0 1 1 17 0" />
      <path d="m15.5 9.5-3.5 5" />
      <circle cx="12" cy="15.5" r="1.4" />
    </svg>
  );
}

/** Person with an exit arrow: talent attrition. */
export function AttritionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <circle cx="9" cy="7.5" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M17.5 12h5" />
      <path d="m20 9.5 2.5 2.5L20 14.5" />
    </svg>
  );
}

/** Group with a fracture line: cultural erosion. */
export function CultureIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <circle cx="7" cy="8" r="2.8" />
      <circle cx="17" cy="8" r="2.8" />
      <path d="M2 18.5a5 5 0 0 1 10 0" />
      <path d="M14 18.5a5 5 0 0 1 8-4" />
      <path d="M12 2.5v4" />
      <path d="M12 9.5v3" />
    </svg>
  );
}

/** Warning triangle: invisible until critical. */
export function WarningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M12 3.5 22 20H2Z" />
      <path d="M12 10v4" />
      <path d="M12 17.2v.1" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m5 12 5 5L19 7" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** Two interlocking rings: partnership between two independent organizations. */
export function CollaborationIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <circle cx="9" cy="12" r="6.5" />
      <circle cx="15" cy="12" r="6.5" />
    </svg>
  );
}

/** Arrow breaking out of a box: opens an external link. */
export function ExternalLinkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps} {...props}>
      <path d="M18 13v6a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5h6" />
      <path d="M14.5 3.5h6v6" />
      <path d="M20 4 10.5 13.5" />
    </svg>
  );
}
