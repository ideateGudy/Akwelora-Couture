"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";

export function HomeBrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);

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
      data-hero-next
      aria-labelledby="brand-statement-heading"
      className="w-full border-b border-border bg-surface text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(5rem,10vw,9rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              The House &middot; Lagos
            </p>
            <h2
              id="brand-statement-heading"
              data-reveal
              className="mt-4 font-display text-2xl font-normal leading-[1.1] tracking-[-0.01em] text-ink"
            >
              African heritage, sculpted to international couture discipline.
            </h2>
            <div
              data-reveal
              className="my-6 h-px w-20 bg-gradient-to-r from-gold to-transparent"
              aria-hidden="true"
            />
            <p
              data-reveal
              className="max-w-[58ch] text-base leading-[1.65] text-ink-muted"
            >
              From hand-woven aso-oke agbadas to corded French lace bridal gowns
              and sharp three-piece tailoring, every Akwelora Couture garment is
              drafted from scratch around your posture, climate, and occasion.
            </p>
            <div data-reveal className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-surface-muted"
              >
                <span>Explore the atelier</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
              <Image
                src="/images/home/brand-statement.webp"
                alt="Akwelora Couture Lagos atelier cutting table and fabric bolts"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
