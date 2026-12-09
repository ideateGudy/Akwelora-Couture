"use client";

import { useRef } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface CtaBandProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function CtaBand({
  eyebrow = "Private Atelier Consultation",
  heading = "Begin your commission.",
  description = "Share your occasion, timeline, and silhouette preferences on WhatsApp—or schedule a private fitting at our Lagos studio.",
}: CtaBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const consultationHref = buildWhatsAppUrl({ intent: "consultation" });

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const targets = sectionRef.current.querySelectorAll("[data-reveal]");
      return revealOnScroll(targets);
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      data-band="dark"
      aria-label="Commission call to action"
      className="w-full border-t border-band-border bg-band-bg text-band-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4.5rem,9vw,7.5rem)]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink"
            >
              {eyebrow}
            </p>
            <h2
              data-reveal
              className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-band-ink"
            >
              {heading}
            </h2>
            <p
              data-reveal
              className="mt-4 max-w-[54ch] text-base text-band-ink-muted"
            >
              {description}
            </p>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-4">
            <a
              href={consultationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-band-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg transition-colors hover:bg-band-gold-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book a Consultation</span>
            </a>
            <Link
              href="/book-a-fitting"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-band-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-ink transition-colors hover:bg-band-elevated"
            >
              Book a Fitting
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
