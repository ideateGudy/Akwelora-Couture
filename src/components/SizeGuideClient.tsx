"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { MeasurementGuide } from "@/types";

function MeasurementDiagram({ audience }: { audience: "Men" | "Women" }) {
  const isMen = audience === "Men";

  return (
    <svg
      viewBox="0 0 320 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${audience} bespoke measurement diagram`}
      className="mx-auto h-auto w-full max-w-[300px]"
    >
      <title>{`${audience} Bespoke Measurement Diagram`}</title>

      {/* Neutral headless dress-form / garment silhouette */}
      <path
        d={
          isMen
            ? "M144 42 L176 42 L182 64 L228 84 L244 218 L224 220 L212 126 L210 246 L214 402 L170 402 L160 272 L150 402 L106 402 L110 246 L108 126 L96 220 L76 218 L92 84 L138 64 Z"
            : "M146 42 L174 42 L178 64 L218 82 L232 206 L214 208 L204 122 L196 176 L218 402 L102 402 L124 176 L116 122 L106 208 L88 206 L102 82 L142 64 Z"
        }
        stroke="var(--ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="var(--surface-muted)"
        fillOpacity="0.45"
      />

      {/* Horizontal / anatomical measurement callout lines */}
      {/* M1 / W1: Neck or Bust */}
      <line
        x1="138"
        y1={isMen ? 64 : 124}
        x2="182"
        y2={isMen ? 64 : 124}
        stroke="var(--gold-ink)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text
        x="252"
        y={isMen ? 68 : 128}
        fill="var(--gold-ink)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M1 Neck" : "W1 Bust"}
      </text>

      {/* M2 / W2: Shoulder or Underbust */}
      <line
        x1={isMen ? 92 : 120}
        y1={isMen ? 84 : 146}
        x2={isMen ? 228 : 200}
        y2={isMen ? 84 : 146}
        stroke="var(--gold-ink)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text
        x="16"
        y={isMen ? 88 : 150}
        fill="var(--gold-ink)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M2 Shoulder" : "W2 Underbust"}
      </text>

      {/* M3 / W3: Chest or Waist */}
      <line
        x1={isMen ? 110 : 124}
        y1={isMen ? 128 : 176}
        x2={isMen ? 210 : 196}
        y2={isMen ? 128 : 176}
        stroke="var(--gold-ink)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text
        x="252"
        y={isMen ? 132 : 180}
        fill="var(--gold-ink)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M3 Chest" : "W3 Waist"}
      </text>

      {/* M4 / W4: Waist or Hips */}
      <line
        x1={isMen ? 112 : 114}
        y1={isMen ? 182 : 226}
        x2={isMen ? 208 : 206}
        y2={isMen ? 182 : 226}
        stroke="var(--gold-ink)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text
        x="16"
        y={isMen ? 186 : 230}
        fill="var(--gold-ink)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M4 Waist" : "W4 Hips"}
      </text>

      {/* Sleeve line */}
      <line
        x1={isMen ? 228 : 218}
        y1="86"
        x2={isMen ? 242 : 232}
        y2={isMen ? 216 : 206}
        stroke="var(--gold-ink)"
        strokeWidth="1.8"
      />
      <text
        x="248"
        y="174"
        fill="var(--gold-ink)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M5 Sleeve" : "W6 Sleeve"}
      </text>

      {/* Length / Hem line */}
      <line
        x1="160"
        y1="64"
        x2="160"
        y2={isMen ? 268 : 400}
        stroke="var(--ink-muted)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <text
        x="16"
        y="340"
        fill="var(--ink-muted)"
        fontSize="11"
        fontWeight="600"
      >
        {isMen ? "M7 Inseam" : "W7 Hem"}
      </text>
    </svg>
  );
}

export function SizeGuideClient({
  menGuide,
  womenGuide,
}: {
  menGuide: MeasurementGuide;
  womenGuide: MeasurementGuide;
}) {
  const [audience, setAudience] = useState<"Men" | "Women">("Men");
  const guide = audience === "Men" ? menGuide : womenGuide;
  const whatsappHref = buildWhatsAppUrl({ intent: "book-fitting" });

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="flex flex-col gap-6 border-b border-border pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
            Educational Guide &middot; Zero Data Stored
          </p>
          <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
            Size &amp; Measurement Guide
          </h1>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted">
            Use this reference when preparing measurements for a remote
            consultation. Final measurements are always confirmed by our tailors
            during your fitting.
          </p>
        </div>

        {/* Accessible Men / Women tabs */}
        <div
          role="tablist"
          aria-label="Measurement guide audience"
          className="inline-flex rounded-[2px] border border-border bg-surface-elevated p-1"
        >
          {(["Men", "Women"] as const).map((tab) => {
            const selected = audience === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${tab}`}
                id={`tab-${tab}`}
                onClick={() => setAudience(tab)}
                className={`min-h-[44px] rounded-[2px] px-6 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selected
                    ? "bg-gold text-[#14110C]"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`panel-${audience}`}
        aria-labelledby={`tab-${audience}`}
        className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16"
      >
        {/* Left: Diagram + Tips */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[2px] border border-border bg-surface-elevated p-6">
            <MeasurementDiagram audience={audience} />
          </div>

          <div className="rounded-[2px] border border-border bg-surface-muted/50 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              Before You Measure
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
              {guide.intro}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-muted">
              {guide.tips.map((tip) => (
                <li key={tip}>&middot; {tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Step-by-step measurement list */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-border border-y border-border">
            {guide.items.map((item) => (
              <div key={item.id} className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-base text-gold-ink lining-nums">
                    {item.code}
                  </span>
                  <h2 className="font-display text-xl font-normal text-ink">
                    {item.name}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-[1.65] text-ink">
                  {item.instructions}
                </p>
                <p className="mt-1 text-xs text-ink-muted">Tip: {item.tip}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book a Fitting on WhatsApp</span>
            </a>
            <Link
              href="/book-a-fitting"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-surface-muted"
            >
              Prepare Fitting Request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
