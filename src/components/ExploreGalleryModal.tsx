"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { useUiOverlay } from "@/components/UiOverlayContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  GALLERY_CATEGORIES,
  type Design,
  type GalleryCategory,
  type GalleryImage,
} from "@/types";

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  front: "Front view",
  back: "Back view",
  fabric: "Fabric details",
  embroidery: "Embroidery and finishing",
  styling: "Styling and full outfit",
};

interface TourSlide {
  category: GalleryCategory;
  image: GalleryImage;
}

interface ExploreGalleryModalProps {
  design: Design;
  onClose: () => void;
}

export function ExploreGalleryModal({
  design,
  onClose,
}: ExploreGalleryModalProps) {
  const { availableCategories, slides } = useMemo(() => {
    const cats: GalleryCategory[] = [];
    const allSlides: TourSlide[] = [];

    for (const cat of GALLERY_CATEGORIES) {
      const items = design.gallery[cat];
      if (items && items.length > 0) {
        cats.push(cat);
        for (const image of items) {
          allSlides.push({ category: cat, image });
        }
      }
    }

    return { availableCategories: cats, slides: allSlides };
  }, [design]);

  const [slideIndex, setSlideIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const { setOverlayOpen } = useUiOverlay();

  useEffect(() => {
    setOverlayOpen("explore-gallery-modal", true);
    return () => setOverlayOpen("explore-gallery-modal", false);
  }, [setOverlayOpen]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && slides.length > 1) {
        setSlideIndex((i) => (i - 1 + slides.length) % slides.length);
        return;
      }
      if (e.key === "ArrowRight" && slides.length > 1) {
        setSlideIndex((i) => (i + 1) % slides.length);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, slides.length]);

  const current = slides[slideIndex];
  if (!current) return null;

  const activeCategory = current.category;
  const whatsappHref = buildWhatsAppUrl({
    intent: "design-enquiry",
    design,
  });

  const selectCategory = (cat: GalleryCategory) => {
    const idx = slides.findIndex((s) => s.category === cat);
    if (idx >= 0) setSlideIndex(idx);
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="explore-gallery-title"
      data-band="dark"
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0A09]/98 text-band-ink"
    >
      {/* Header (shrink-0 so never clipped) */}
      <div className="flex shrink-0 items-center justify-between border-b border-band-border px-[clamp(1.25rem,4vw,4rem)] py-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-band-gold-ink">
            Categorised Photo Tour
          </p>
          <h2
            id="explore-gallery-title"
            className="font-display text-lg font-normal text-band-ink sm:text-xl"
          >
            {design.name}
          </h2>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close Explore Gallery"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-band-border text-band-ink hover:border-band-gold"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Category pills (shrink-0 so never clipped on 390x667) */}
      <div
        role="tablist"
        aria-label="Gallery view categories"
        className="flex shrink-0 flex-wrap gap-2 border-b border-band-border px-[clamp(1.25rem,4vw,4rem)] py-3"
      >
        {availableCategories.map((cat) => {
          const selected = cat === activeCategory;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => selectCategory(cat)}
              className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                selected
                  ? "border-band-gold bg-band-gold text-band-bg"
                  : "border-band-border bg-band-elevated text-band-ink-muted hover:border-band-gold hover:text-band-ink"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          );
        })}
      </div>

      {/* Scrollable body (min-h-0 flex-1 overflow-y-auto) */}
      <div
        className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-[clamp(1.25rem,4vw,4rem)] py-6"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || slides.length <= 1) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) >= 40) {
            setSlideIndex((i) =>
              dx < 0
                ? (i + 1) % slides.length
                : (i - 1 + slides.length) % slides.length,
            );
          }
        }}
      >
        <div className="relative flex w-full max-w-3xl items-center justify-center gap-3">
          {slides.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
              }
              aria-label="Previous tour image"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[2px] border border-band-border bg-band-elevated text-band-ink hover:border-band-gold"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div className="flex flex-1 flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image.src}
              alt={current.image.alt}
              className="max-h-[55vh] w-auto max-w-full rounded-[2px] border border-band-border object-contain"
            />
            <p className="mt-4 text-center text-sm text-band-ink-muted">
              {current.image.alt}
            </p>
          </div>

          {slides.length > 1 && (
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
              aria-label="Next tour image"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[2px] border border-band-border bg-band-elevated text-band-ink hover:border-band-gold"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Footer (shrink-0) */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-band-border px-[clamp(1.25rem,4vw,4rem)] py-3.5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-band-ink-muted lining-nums">
          {slideIndex + 1} / {slides.length} &middot;{" "}
          {CATEGORY_LABELS[activeCategory]}
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-band-gold px-5 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg hover:bg-band-gold-ink"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
