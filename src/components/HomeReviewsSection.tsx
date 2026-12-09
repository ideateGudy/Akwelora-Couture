"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, Star, X } from "lucide-react";
import { useUiOverlay } from "@/components/UiOverlayContext";
import { isClientPlaceholder, siteConfig } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import type { Review } from "@/types";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HomeReviewsSection({ reviews }: { reviews: Review[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const tl1Ref = useRef<gsap.core.Tween | null>(null);
  const tl2Ref = useRef<gsap.core.Tween | null>(null);

  const [paused, setPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { setOverlayOpen } = useUiOverlay();

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const hasPlaceholders = reviews.some((r) => r.isPlaceholder);
  const showRating =
    !hasPlaceholders &&
    !isClientPlaceholder(siteConfig.rating) &&
    !isClientPlaceholder(siteConfig.reviewCount);
  const showGoogleReviewPill =
    !hasPlaceholders && !isClientPlaceholder(siteConfig.googleReviewUrl);

  const row1 = reviews.filter((_, i) => i % 2 === 0);
  const row2 = reviews.filter((_, i) => i % 2 === 1);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const targets = sectionRef.current.querySelectorAll("[data-reveal]");
      return revealOnScroll(targets);
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const r1 = row1Ref.current;
      const r2 = row2Ref.current;
      if (!r1 || !r2) return;

      tl1Ref.current = gsap.to(r1, {
        xPercent: -50,
        duration: 34,
        ease: "none",
        repeat: -1,
      });

      tl2Ref.current = gsap.fromTo(
        r2,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 38,
          ease: "none",
          repeat: -1,
        },
      );

      return () => {
        tl1Ref.current?.kill();
        tl2Ref.current?.kill();
        tl1Ref.current = null;
        tl2Ref.current = null;
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  useEffect(() => {
    const active = !paused && !modalOpen;
    if (active) {
      tl1Ref.current?.play();
      tl2Ref.current?.play();
    } else {
      tl1Ref.current?.pause();
      tl2Ref.current?.pause();
    }
  }, [paused, modalOpen]);

  useEffect(() => {
    setOverlayOpen("reviews-modal", modalOpen);
  }, [modalOpen, setOverlayOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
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
  }, [modalOpen]);

  const openModalFrom = (el: HTMLButtonElement) => {
    triggerRef.current = el;
    setModalOpen(true);
  };

  const renderCard = (review: Review, keyPrefix: string) => (
    <article
      key={`${keyPrefix}-${review.id}`}
      className="flex w-[310px] shrink-0 flex-col justify-between rounded-[2px] border border-border bg-surface-elevated p-6 sm:w-[360px]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {review.garment}
          </span>
          <span className="text-[11px] text-ink-muted">{review.date}</span>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-[1.65] text-ink">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <div>
          <p className="text-xs font-semibold text-ink">{review.author}</p>
          <p className="text-[11px] text-ink-muted">{review.location}</p>
        </div>
        <button
          type="button"
          onClick={(e) => openModalFrom(e.currentTarget)}
          className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink hover:text-ink"
        >
          Read more
        </button>
      </div>
    </article>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="reviews-heading"
      className="w-full overflow-hidden border-b border-border bg-surface text-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pt-[clamp(5rem,10vw,8rem)] pb-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              Client Notes
            </p>
            <h2
              id="reviews-heading"
              data-reveal
              className="mt-3 font-display text-2xl font-normal leading-[1.1] tracking-[-0.01em] text-ink"
            >
              Worn With Quiet Confidence
            </h2>
            {hasPlaceholders && (
              <p className="mt-2 inline-block rounded-[2px] border border-border bg-surface-muted px-3 py-1 text-xs text-ink-muted">
                Sample reviews, replace with genuine customer feedback
              </p>
            )}
            {showRating && (
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-muted lining-nums">
                <Star
                  className="h-4 w-4 fill-gold text-gold"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.rating} / 5 ({siteConfig.reviewCount} reviews)
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume reviews marquee" : "Pause reviews marquee"}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={(e) => openModalFrom(e.currentTarget)}
              className="inline-flex min-h-[44px] items-center rounded-[2px] border border-gold px-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-surface-muted"
            >
              Read all reviews
            </button>

            {showGoogleReviewPill && (
              <a
                href={siteConfig.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-border px-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold"
              >
                Review us on Google
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Marquee or reduced-motion static list */}
      {prefersReducedMotion ? (
        <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pb-[clamp(4rem,8vw,7rem)]">
          <div className="flex gap-6 overflow-x-auto pb-4">
            {reviews.map((r) => renderCard(r, "static"))}
          </div>
        </div>
      ) : (
        <div
          className="space-y-6 pb-[clamp(4rem,8vw,7rem)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div ref={row1Ref} className="flex w-max gap-6">
              {row1.map((r) => renderCard(r, "r1a"))}
              {row1.map((r) => renderCard(r, "r1b"))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div ref={row2Ref} className="flex w-max gap-6">
              {row2.map((r) => renderCard(r, "r2a"))}
              {row2.map((r) => renderCard(r, "r2b"))}
            </div>
          </div>
        </div>
      )}

      {/* All Reviews Modal */}
      {modalOpen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-reviews-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/80 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalOpen(false);
              window.requestAnimationFrame(() => triggerRef.current?.focus());
            }
          }}
        >
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-[4px] border border-border bg-surface text-ink">
            <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4">
              <div>
                <h3
                  id="all-reviews-modal-title"
                  className="font-display text-xl font-normal text-ink"
                >
                  Client Notes
                </h3>
                {hasPlaceholders && (
                  <p className="mt-1 text-xs text-ink-muted">
                    Sample reviews, replace with genuine customer feedback
                  </p>
                )}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  window.requestAnimationFrame(() =>
                    triggerRef.current?.focus(),
                  );
                }}
                aria-label="Close reviews modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-border text-ink hover:border-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6">
              {reviews.map((review) => (
                <article
                  key={`modal-${review.id}`}
                  className="rounded-[2px] border border-border bg-surface-elevated p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                      {review.garment}
                    </span>
                    <span className="text-xs text-ink-muted">{review.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-[1.65] text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-ink-muted">
                    {review.author} &middot; {review.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
