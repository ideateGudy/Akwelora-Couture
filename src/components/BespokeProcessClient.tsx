"use client";

import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { PricingFactor, ProcessStep } from "@/types";

interface BespokeProcessClientProps {
  steps: ProcessStep[];
  pricingFactors: PricingFactor[];
}

export function BespokeProcessClient({
  steps,
  pricingFactors,
}: BespokeProcessClientProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      const targets = rootRef.current.querySelectorAll("[data-reveal]");
      return revealOnScroll(targets);
    },
    { scope: rootRef },
  );

  const quoteHref = buildWhatsAppUrl({
    intent: "consultation",
    extra: { note: "Requesting a bespoke commission quote" },
  });

  return (
    <div ref={rootRef}>
      {/* Page Header */}
      <section className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pt-[clamp(3.5rem,7vw,6rem)] pb-14 border-b border-border">
        <p
          data-reveal
          className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
        >
          From Sketch to Fitting
        </p>
        <h1
          data-reveal
          className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink"
        >
          The Bespoke Process
        </h1>
        <p
          data-reveal
          className="mt-4 max-w-[62ch] text-base leading-[1.65] text-ink-muted"
        >
          Every Akwelora Couture garment is drafted individually around your
          posture, fabric selection, and occasion. Here is how a commission moves
          from initial conversation to final pressing.
        </p>
      </section>

      {/* 6-step editorial timeline */}
      <section
        aria-label="Commission steps"
        className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="space-y-16">
          {steps.map((step, idx) => {
            const cleanTimeframe = step.timeframe.replace(
              /\s*\(TODO\(client\)\)/g,
              "",
            );
            const reverse = idx % 2 === 1;

            return (
              <article
                key={step.slug}
                data-reveal
                className="grid items-center gap-8 border-b border-border pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xl text-gold-ink lining-nums">
                      0{step.stepNumber}
                    </span>
                    <span className="text-xs text-ink-muted">&middot;</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {cleanTimeframe}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-normal text-ink sm:text-2xl">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-base font-medium text-ink">
                    {step.summary}
                  </p>
                  <p className="mt-3 max-w-[58ch] text-base leading-[1.65] text-ink-muted">
                    {step.details}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pricing Guide (#pricing) */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="w-full scroll-mt-24 border-t border-border bg-surface-muted/40"
      >
        <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4.5rem,9vw,7.5rem)]">
          <div className="max-w-2xl">
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              Transparent Commissioning
            </p>
            <h2
              id="pricing-heading"
              data-reveal
              className="mt-3 font-display text-2xl font-normal leading-[1.1] text-ink"
            >
              Bespoke Pricing Guide
            </h2>
            <p
              data-reveal
              className="mt-4 text-base leading-[1.65] text-ink-muted"
            >
              Because no two commissions share identical fabric yardage or
              embroidery hours, pricing is prepared individually following your
              initial consultation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {pricingFactors.map((factor) => (
              <div
                key={factor.title}
                data-reveal
                className="rounded-[2px] border border-border bg-surface-elevated p-6"
              >
                <h3 className="font-display text-lg font-normal text-ink">
                  {factor.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-muted">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div
              data-reveal
              className="rounded-[2px] border border-border bg-surface-elevated p-6"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                Starting Prices
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
                Where a silhouette displays a starting figure in Naira (₦), it
                reflects the base cloth and standard finishing for that design
                before custom embroidery extensions or rare fabric upgrades.
              </p>
            </div>
            <div
              data-reveal
              className="rounded-[2px] border border-border bg-surface-elevated p-6"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                Price on Request
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
                Designs marked &ldquo;Price on Request&rdquo; are quoted
                directly after we confirm your preferred textile grade,
                embroidery density, and event date on WhatsApp.
              </p>
            </div>
          </div>

          <div data-reveal className="mt-10">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request a Tailored Quote</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
