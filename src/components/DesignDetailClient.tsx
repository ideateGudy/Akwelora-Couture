"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { DesignCard } from "@/components/DesignCard";
import { ExploreGalleryModal } from "@/components/ExploreGalleryModal";
import { Lightbox } from "@/components/Lightbox";
import { isClientPlaceholder, siteConfig } from "@/config/site";
import { formatNaira } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GALLERY_CATEGORIES, type Design, type GalleryImage } from "@/types";

interface DesignDetailClientProps {
  design: Design;
  related: Design[];
}

export function DesignDetailClient({
  design,
  related,
}: DesignDetailClientProps) {
  const images = useMemo<GalleryImage[]>(() => {
    const list: GalleryImage[] = [];
    for (const cat of GALLERY_CATEGORIES) {
      const items = design.gallery[cat];
      if (items && items.length > 0) list.push(...items);
    }
    return list;
  }, [design]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const exploreTriggerRef = useRef<HTMLButtonElement>(null);

  const enquiryHref = buildWhatsAppUrl({
    intent: "design-enquiry",
    design,
  });
  const customHref = buildWhatsAppUrl({
    intent: "custom-order",
    design,
  });
  const fittingHref = buildWhatsAppUrl({
    intent: "book-fitting",
    design,
  });

  const hasPhone = !isClientPlaceholder(siteConfig.phoneTel);
  const hasInstagram = !isClientPlaceholder(siteConfig.instagram);

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(2.5rem,5vw,4rem)]">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/collections" className="hover:text-ink">
              Collections
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/collections?category=${encodeURIComponent(design.category)}`}
              className="hover:text-ink"
            >
              {design.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-ink">
            {design.name}
          </li>
        </ol>
      </nav>

      {/* Main product layout */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Gallery */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full-screen gallery for ${design.name}`}
              className="group relative block h-full w-full"
            >
              {images[activeIndex] && (
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#0B0A09]/75 text-[#F3EDE0] opacity-85 transition-opacity group-hover:opacity-100"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (i) => (i - 1 + images.length) % images.length,
                    )
                  }
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-[2px] bg-[#0B0A09]/70 text-[#F3EDE0] hover:bg-[#0B0A09]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((i) => (i + 1) % images.length)
                  }
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-[2px] bg-[#0B0A09]/70 text-[#F3EDE0] hover:bg-[#0B0A09]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3">
              {images.map((img, idx) => (
                <button
                  key={img.alt + idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${img.alt}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                  className={`aspect-[3/4] overflow-hidden rounded-[2px] border transition-colors ${
                    idx === activeIndex
                      ? "border-gold"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Conversion */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
              {design.category}
            </span>
            <span className="text-xs text-ink-muted">&middot;</span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              {design.audience}
            </span>
          </div>

          <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
            {design.name}
          </h1>

          <p className="mt-4 font-display text-xl text-ink lining-nums">
            {formatNaira(design.startingPrice)}
          </p>

          <p className="mt-5 max-w-[60ch] text-base leading-[1.65] text-ink-muted">
            {design.description}
          </p>

          {/* Key facts */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-border py-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                Occasion
              </dt>
              <dd className="mt-1 text-sm text-ink">
                {design.occasion.join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                Fabric
              </dt>
              <dd className="mt-1 text-sm text-ink">
                {design.fabric.join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                Estimated Lead Time
              </dt>
              <dd className="mt-1 text-sm text-ink">
                {design.leadTime.replace(/\s*\(TODO\(client\)\)/g, "")}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                Commission Type
              </dt>
              <dd className="mt-1 text-sm text-ink">
                Made to measure · Lagos Atelier
              </dd>
            </div>
          </dl>

          {/* Feature checklist */}
          {design.features.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {design.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-ink-muted"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Primary & Secondary Conversion CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire about this design</span>
            </a>
            <a
              href={customHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-[2px] border border-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-surface-muted"
            >
              Request a custom version
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              ref={exploreTriggerRef}
              type="button"
              onClick={() => setExploreOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold hover:text-gold-ink"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              <span>Explore Gallery</span>
            </button>
            <a
              href={fittingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted hover:border-gold hover:text-ink"
            >
              Book a Fitting
            </a>
            {hasInstagram && (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted hover:border-gold hover:text-ink"
              >
                Instagram DM
              </a>
            )}
            {hasPhone && (
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted hover:border-gold hover:text-ink"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Studio</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Related Designs */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-24 border-t border-border pt-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
            From the Atelier
          </p>
          <h2
            id="related-heading"
            className="mt-3 font-display text-2xl font-normal text-ink"
          >
            You May Also Like
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <DesignCard key={item.slug} design={item} />
            ))}
          </div>
        </section>
      )}

      {lightboxOpen && (
        <Lightbox
          images={images}
          initialIndex={activeIndex}
          title={design.name}
          onClose={() => {
            setLightboxOpen(false);
            window.requestAnimationFrame(() => {
              triggerRef.current?.focus();
            });
          }}
        />
      )}

      {exploreOpen && (
        <ExploreGalleryModal
          design={design}
          onClose={() => {
            setExploreOpen(false);
            window.requestAnimationFrame(() => {
              exploreTriggerRef.current?.focus();
            });
          }}
        />
      )}
    </div>
  );
}
