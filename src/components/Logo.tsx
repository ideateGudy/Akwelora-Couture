import type { SVGProps } from "react";

export type LogoTone = "auto" | "light" | "dark";

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  tone?: LogoTone;
  className?: string;
}

const TONE_COLORS: Record<
  LogoTone,
  { wordmark: string; sub: string; thread: string }
> = {
  auto: {
    wordmark: "var(--ink)",
    sub: "var(--gold-ink)",
    thread: "var(--gold)",
  },
  light: {
    wordmark: "#F3EDE0",
    sub: "#D9BC7C",
    thread: "#D9BC7C",
  },
  dark: {
    wordmark: "#14110C",
    sub: "#6E5522",
    thread: "#B8964F",
  },
};

/**
 * Hand-built inline SVG brand wordmark:
 * AKWELORA in spaced serif capitals, COUTURE beneath,
 * and a champagne-gold needle & thread passing through the initial A.
 */
export function Logo({ tone = "auto", className = "", ...props }: LogoProps) {
  const colors = TONE_COLORS[tone];

  return (
    <svg
      viewBox="0 0 320 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Akwelora Couture"
      className={className}
      {...props}
    >
      {/* Bespoke needle & champagne-gold thread weaving through the initial A */}
      <path
        d="M14 34 C24 27, 36 27, 47 22"
        stroke={colors.thread}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Needle shaft & eye */}
      <path
        d="M44 23 L57 17"
        stroke={colors.thread}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse
        cx="58.5"
        cy="16.3"
        rx="2.1"
        ry="1.1"
        transform="rotate(-24 58.5 16.3)"
        stroke={colors.thread}
        strokeWidth="1.1"
      />

      {/* Primary wordmark: AKWELORA */}
      <text
        x="160"
        y="34"
        textAnchor="middle"
        fill={colors.wordmark}
        style={{
          fontFamily:
            'var(--font-display), Georgia, "Times New Roman", serif',
          fontSize: "27px",
          fontWeight: 500,
          letterSpacing: "0.24em",
        }}
      >
        AKWELORA
      </text>

      {/* Hairline rule */}
      <line
        x1="92"
        y1="43"
        x2="228"
        y2="43"
        stroke={colors.thread}
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />

      {/* Secondary wordmark: COUTURE */}
      <text
        x="160"
        y="58"
        textAnchor="middle"
        fill={colors.sub}
        style={{
          fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
          fontSize: "9.5px",
          fontWeight: 600,
          letterSpacing: "0.52em",
        }}
      >
        COUTURE
      </text>
    </svg>
  );
}
