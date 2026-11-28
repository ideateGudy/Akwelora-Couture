import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { getFaqItems } from "@/data/faq";
import { buildFaqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about bespoke commissions, fabrics, fittings, pricing, delivery, and privacy at Akwelora Couture.",
};

export default function FaqPage() {
  const items = getFaqItems();

  return (
    <div className="w-full">
      <JsonLd data={buildFaqJsonLd(items)} />
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
        <div className="max-w-2xl border-b border-border pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
            Client Care &middot; Guidance
          </p>
          <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted">
            Everything you need to know before beginning a bespoke commission
            with our Lagos atelier.
          </p>
        </div>

        <div className="mt-12 max-w-4xl">
          <FaqAccordion items={items} />
        </div>
      </div>

      <CtaBand />
    </div>
  );
}
