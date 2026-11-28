import type { SVGProps } from "react";

export type MonogramVariant =
  | "gold-on-black"
  | "black-on-gold"
  | "auto"
  | "single-color";

export interface MonogramProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  variant?: MonogramVariant;
  size?: number;
  className?: string;
}

const VARIANT_STYLES: Record<
  MonogramVariant,
  { bg: string; fg: string; hasBg: boolean }
> = {
  "gold-on-black": { bg: "#0B0A09", fg: "#D9BC7C", hasBg: true },
  "black-on-gold": { bg: "#B8964F", fg: "#0B0A09", hasBg: true },
  auto: { bg: "transparent", fg: "var(--gold-ink)", hasBg: false },
  "single-color": { bg: "transparent", fg: "currentColor", hasBg: false },
};

/**
 * Simplified architectural AC monogram:
 * Flat geometry, max 2 colours, thick stroke widths that survive
 * 16px favicons, garment labels, packaging, and single-colour embroidery.
 */
export function Monogram({
  variant = "gold-on-black",
  size = 64,
  className = "",
  ...props
}: MonogramProps) {
  const { bg, fg, hasBg } = VARIANT_STYLES[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Akwelora Couture Monogram"
      className={className}
      {...props}
    >
      {hasBg && <rect width="64" height="64" rx="2" fill={bg} />}
      {/* Subtle outer frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="1"
        stroke={fg}
        strokeWidth="2"
        strokeOpacity="0.45"
      />
      {/* Architectural A */}
      <path
        d="M15 47 L26.5 17 L38 47"
        stroke={fg}
        strokeWidth="3.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Thread crossbar */}
      <path
        d="M18.5 37.5 L34.5 37.5"
        stroke={fg}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Interlocking C */}
      <path
        d="M49 23.5 C46 19.2 41.2 17.5 36.8 18.8 C31.4 20.4 28.5 25.8 28.5 32 C28.5 38.2 31.4 43.6 36.8 45.2 C41.2 46.5 46 44.8 49 40.5"
        stroke={fg}
        strokeWidth="3.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
