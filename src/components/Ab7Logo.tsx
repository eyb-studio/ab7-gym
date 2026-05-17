import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  /** When true, render only the compact mark (just "7") with a tight square viewBox. */
  markOnly?: boolean;
  outline?: boolean;
};

/**
 * AB7 wordmark — typographic, set in Anton for a heavy, condensed feel.
 * Mark-only mode renders just the "7" inside a thin square frame, sized
 * to align flush with adjacent text in the nav.
 */
export function Ab7Logo({ className, markOnly, outline }: Props) {
  const fill = outline ? "none" : "currentColor";
  const stroke = outline ? "currentColor" : "none";

  if (markOnly) {
    return (
      <svg
        viewBox="0 0 100 100"
        className={cn("h-auto w-auto", className)}
        aria-label="AB7"
      >
        <rect
          x="3"
          y="3"
          width="94"
          height="94"
          fill="none"
          stroke="currentColor"
          strokeWidth={outline ? 3 : 4}
        />
        <text
          x="50"
          y="78"
          textAnchor="middle"
          fontFamily="var(--font-anton), 'Anton', sans-serif"
          fontSize="78"
          fontWeight="400"
          letterSpacing="-2"
          fill={fill}
          stroke={stroke}
          strokeWidth={outline ? 1.2 : 0}
        >
          7
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 100"
      className={cn("h-auto w-auto", className)}
      aria-label="AB7 GYM"
    >
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        fill="none"
        stroke="currentColor"
        strokeWidth={outline ? 3 : 4}
      />
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fontFamily="var(--font-anton), 'Anton', sans-serif"
        fontSize="78"
        fontWeight="400"
        letterSpacing="-2"
        fill={fill}
        stroke={stroke}
        strokeWidth={outline ? 1.2 : 0}
      >
        7
      </text>
      <text
        x="118"
        y="62"
        fontFamily="var(--font-anton), 'Anton', sans-serif"
        fontSize="58"
        letterSpacing="6"
        fill={fill}
        stroke={stroke}
        strokeWidth={outline ? 1 : 0}
      >
        AB7
      </text>
      <text
        x="118"
        y="85"
        fontFamily="var(--font-jetbrains), monospace"
        fontSize="11"
        letterSpacing="6"
        fill={fill}
        opacity="0.55"
      >
        GYM · AJMAN
      </text>
    </svg>
  );
}
