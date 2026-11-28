"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import type { ProcessStep } from "@/types";

const SERVICES = [
  {
    title: "Traditional & Native Attire",
    subtitle: "Agbada, Senator & Iro and Buba",
    description:
      "Hand-woven aso-oke, jacquard brocade, and silk kaftans finished with raised metallic embroidery.",
    imageSrc: "/images/home/services-traditional.webp",
    href: "/collections?category=Agbada",
  },
  {
    title: "Western Tailoring",
    subtitle: "Three-Piece Suits & Dinner Jackets",
    description:
      "Full-canvas construction in breathable wool and silk-wool blends cut for sharp structure.",
    imageSrc: "/images/home/services-western.webp",
    href: "/collections?category=Men%27s+Suits",
  },
  {
    title: "Gowns & Bridal",
    subtitle: "Evening & Ceremonial Bridal Wear",
    description:
      "Corded French lace, liquid silk satin, and hand-beaded aso-oke bridal ensembles sculpted to your posture.",
    imageSrc: "/images/home/services-gowns-bridal.webp",
    href: "/collections?category=Bridal+Wear",
  },
  {
    title: "Occasion Wear",
    subtitle: "Aso-ebi & Contemporary Fusion",
    description:
      "Statement silhouettes for milestone receptions, weddings, and black-tie cultural evenings.",
    imageSrc: "/images/home/services-occasion.webp",
    href: "/collections?category=Occasion+Wear",
  },
] as const;

export function HomeServicesAndProcess({
  processSteps,
}: {
  processSteps: ProcessStep[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const targets = sectionRef.current.querySelectorAll("[data-reveal]");
      return revealOnScroll(targets);
    },
    { scope: sectionRef },
  );

  // 4-step teaser: Consultation, Design & Fabric, Measurements/Fitting, Delivery
  const teaserSteps = [
    processSteps[0],
    processSteps[1],
    processSteps[2],
    processSteps[5],
  ].filter(Boolean);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="w-full border-b border-border bg-surface text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(5rem,10vw,9rem)]">
        {/* Services Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
                Atelier Disciplines
              </p>
              <span className="inline-flex items-center rounded-[2px] bg-oxblood px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-oxblood-ink">
                Made to Order
              </span>
            </div>
            <h2
              id="services-heading"
              data-reveal
              className="mt-3 font-display text-2xl font-normal leading-[1.1] tracking-[-0.01em] text-ink"
            >
              What We Craft
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-[44ch] text-sm leading-[1.65] text-ink-muted"
          >
            Every commission is cut individually in our Lagos atelier—bridging
            Nigerian textile mastery with disciplined tailoring.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              data-reveal
              className="group flex flex-col rounded-[2px] border border-border bg-surface-elevated transition-colors hover:border-gold"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={service.imageSrc}
                  alt={service.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                    {service.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-normal text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                    {service.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink group-hover:text-gold-ink">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Process Teaser */}
        <div className="mt-24 border-t border-border pt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                data-reveal
                className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
              >
                How a Commission Works
              </p>
              <h2
                data-reveal
                className="mt-3 font-display text-2xl font-normal leading-[1.1] tracking-[-0.01em] text-ink"
              >
                The Bespoke Process
              </h2>
            </div>
            <Link
              href="/bespoke-process"
              data-reveal
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink transition-colors hover:text-ink"
            >
              <span>See the full process</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teaserSteps.map((step, idx) => (
              <div
                key={step.slug}
                data-reveal
                className="flex flex-col rounded-[2px] border border-border bg-surface-elevated p-6"
              >
                <span className="font-display text-xl text-gold-ink lining-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-normal text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Calm pricing teaser */}
          <div
            data-reveal
            className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[2px] border border-border bg-surface-muted/60 px-6 py-5 sm:flex-row sm:items-center"
          >
            <p className="text-sm text-ink-muted">
              Every commission is priced individually around fabric provenance,
              embroidery density, and tailoring hours.
            </p>
            <Link
              href="/bespoke-process#pricing"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink hover:text-ink"
            >
              <span>Read the pricing guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
