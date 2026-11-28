"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
} from "lucide-react";
import { Lightbox } from "@/components/Lightbox";
import { formatNaira } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GALLERY_CATEGORIES, type Design, type GalleryImage } from "@/types";

export function DesignCard({ design }: { design: Design }) {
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const waHref = buildWhatsAppUrl({
    intent: "design-enquiry",
    design,
  });

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <>
      <article className="group flex flex-col rounded-[2px] border border-border bg-surface-elevated">
        <div
          className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || images.length <= 1) return;
            const dx =
              (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) >= 40) {
              if (dx < 0) next();
              else prev();
            }
          }}
        >
          {/* Clickable image button opens Lightbox (separate from title link) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open gallery lightbox for ${design.name}`}
            className="relative block h-full w-full overflow-hidden text-left"
          >
            {images[activeIndex] && (
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#0B0A09]/70 text-[#F3EDE0] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* In-card left/right arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous image of ${design.name}`}
                className="absolute top-1/2 left-2 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-[2px] bg-[#0B0A09]/65 text-[#F3EDE0] opacity-85 transition-opacity hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next image of ${design.name}`}
                className="absolute top-1/2 right-2 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-[2px] bg-[#0B0A09]/65 text-[#F3EDE0] opacity-85 transition-opacity hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Dot indicators (44px tap height, compact visual dot) */}
              <div className="absolute inset-x-0 bottom-1 z-10 flex items-center justify-center gap-0.5">
                {images.map((img, idx) => (
                  <button
                    key={img.alt + idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show image ${idx + 1} of ${images.length} for ${design.name}`}
                    aria-current={idx === activeIndex ? "true" : undefined}
                    className="inline-flex min-h-[44px] min-w-[24px] items-center justify-center"
                  >
                    <span
                      className={`block h-2 w-2 rounded-full transition-opacity ${
                        idx === activeIndex
                          ? "bg-band-gold opacity-100"
                          : "bg-band-ink opacity-45"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                {design.category}
              </p>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                {design.audience}
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-normal leading-[1.2] text-ink">
              <Link
                href={`/collections/${design.slug}`}
                className="hover:text-gold-ink"
              >
                {design.name}
              </Link>
            </h2>
            <p className="mt-2 font-display text-base text-ink-muted lining-nums">
              {formatNaira(design.startingPrice)}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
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
    </>
  );
}
