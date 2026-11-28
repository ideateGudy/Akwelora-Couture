"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useUiOverlay } from "@/components/UiOverlayContext";
import type { GalleryImage } from "@/types";

interface LightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  title: string;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

export function Lightbox({
  images,
  initialIndex,
  title,
  onClose,
  returnFocusTo,
}: LightboxProps) {
  const [index, setIndex] = useState(
    Math.min(Math.max(initialIndex, 0), Math.max(0, images.length - 1)),
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const { setOverlayOpen } = useUiOverlay();

  useEffect(() => {
    setOverlayOpen("lightbox", true);
    return () => setOverlayOpen("lightbox", false);
  }, [setOverlayOpen]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        returnFocusTo?.focus();
        return;
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setIndex((i) => (i - 1 + images.length) % images.length);
        return;
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        setIndex((i) => (i + 1) % images.length);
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
  }, [images.length, onClose, returnFocusTo]);

  const current = images[index];
  if (!current) return null;

  const handleClose = () => {
    onClose();
    returnFocusTo?.focus();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      data-band="dark"
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0A09]/95 text-band-ink backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-band-border px-[clamp(1.25rem,4vw,4rem)] py-4">
        <div>
          <h2 id="lightbox-title" className="font-display text-lg text-band-ink">
            {title}
          </h2>
          <p className="text-xs text-band-ink-muted lining-nums">
            {index + 1} / {images.length}
          </p>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label="Close lightbox"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-band-border text-band-ink hover:border-band-gold"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Image stage */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || images.length <= 1) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) >= 40) {
            setIndex((i) =>
              dx < 0
                ? (i + 1) % images.length
                : (i - 1 + images.length) % images.length,
            );
          }
        }}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + images.length) % images.length)
            }
            aria-label="Previous image"
            className="absolute left-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-band-border bg-band-bg/80 text-band-ink hover:border-band-gold sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className="relative flex h-full max-h-[75vh] w-full max-w-2xl items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-[2px] border border-band-border object-contain"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % images.length)}
            aria-label="Next image"
            className="absolute right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-band-border bg-band-bg/80 text-band-ink hover:border-band-gold sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption footer */}
      <div className="shrink-0 border-t border-band-border px-[clamp(1.25rem,4vw,4rem)] py-4 text-center">
        <p className="text-sm text-band-ink-muted">{current.alt}</p>
      </div>
    </div>
  );
}
