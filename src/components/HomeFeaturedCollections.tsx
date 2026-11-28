"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import { formatNaira } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { DESIGN_CATEGORIES, type Design, type DesignCategory } from "@/types";

const CATEGORY_IMAGES: Record<DesignCategory, string> = {
  Agbada: "/images/home/category-agbada.webp",
  "Senator and Native Wear": "/images/home/category-senator-native.webp",
  "Men's Suits": "/images/home/category-mens-suits.webp",
  "Women's Dresses and Gowns": "/images/home/category-womens-dresses-gowns.webp",
  "Bridal Wear": "/images/home/category-bridal.webp",
  "Occasion Wear": "/images/home/category-occasion-wear.webp",
};

export function HomeFeaturedCollections({
  designs,
}: {
  designs: Design[];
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-collections-heading"
      className="w-full border-b border-border bg-surface text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(5rem,10vw,9rem)]">
        {/* Section header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              Signature Commissions
            </p>
            <h2
              id="featured-collections-heading"
              data-reveal
              className="mt-3 font-display text-2xl font-normal leading-[1.1] tracking-[-0.01em] text-ink"
            >
              Featured Collections
            </h2>
          </div>

          <Link
            href="/collections"
            data-reveal
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink transition-colors hover:text-ink"
          >
            <span>View all collections</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 6 Featured Design Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((design) => {
            const cover = design.gallery.front?.[0];
            const waHref = buildWhatsAppUrl({
              intent: "design-enquiry",
              design,
            });

            return (
              <article
                key={design.slug}
                data-reveal
                className="group flex flex-col rounded-[2px] border border-border bg-surface-elevated"
              >
                <Link
                  href={`/collections/${design.slug}`}
                  className="relative block aspect-[3/4] w-full overflow-hidden bg-surface-muted"
                >
                  {cover && (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                      {design.category}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-normal leading-[1.2] text-ink">
                      <Link
                        href={`/collections/${design.slug}`}
                        className="hover:text-gold-ink"
                      >
                        {design.name}
                      </Link>
                    </h3>
                    <p className="mt-2 font-display text-base text-ink-muted lining-nums">
                      {formatNaira(design.startingPrice)}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-border">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[2px] border border-gold px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-surface-muted"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire</span>
                    </a>
                    <Link
                      href={`/collections/${design.slug}`}
                      aria-label={`View details for ${design.name}`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-border text-ink-muted transition-colors hover:border-gold hover:text-ink"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Six Category Entry Points */}
        <div className="mt-20 border-t border-border pt-14">
          <p
            data-reveal
            className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
          >
            Browse by Silhouette
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {DESIGN_CATEGORIES.map((category) => (
              <Link
                key={category}
                href={`/collections?category=${encodeURIComponent(category)}`}
                data-reveal
                className="group flex flex-col justify-between rounded-[2px] border border-border bg-surface-elevated p-4 transition-colors hover:border-gold"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-surface-muted">
                  <Image
                    src={CATEGORY_IMAGES[category]}
                    alt={`${category} collection`}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 16vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-3 inline-flex min-h-[44px] items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink group-hover:text-gold-ink">
                  <span>{category}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
