"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowDown, MessageCircle } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { attachScrollVideo } from "@/lib/scrollVideo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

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

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const useFallbackPoster = prefersReducedMotion || videoError;

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const items = copyRef.current?.querySelectorAll("[data-hero-animate]");
      if (!items || items.length === 0) return;

      gsap.from(items, {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] },
  );

  useGSAP(
    () => {
      if (useFallbackPoster) return;
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      return attachScrollVideo({
        container,
        video,
        desktopSrc: "/videos/hero.mp4",
        mobileSrc: "/videos/hero-mobile.mp4",
        refreshPriority: 1,
        scrollToTopOnSetup: true,
        onSetupTimeline: (tl) => {
          if (copyRef.current) {
            tl.to(
              copyRef.current,
              {
                opacity: 0.15,
                y: -16,
                duration: 0.35,
                ease: "power2.out",
              },
              0.75,
            );
          }
        },
      });
    },
    { scope: containerRef, dependencies: [useFallbackPoster] },
  );

  const handleScrollCue = () => {
    const nextSection = document.querySelector("[data-hero-next]");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappHref = buildWhatsAppUrl({ intent: "consultation" });

  return (
    <section
      ref={containerRef}
      data-band="dark"
      aria-label="Akwelora Couture — Bespoke Showcase"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-band-bg text-band-ink"
    >
      {/* Background video or reduced-motion/error static end-frame */}
      {useFallbackPoster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/hero-poster-end.jpg"
          alt="Embroidered ivory agbada crafted by Akwelora Couture"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform [transform:translateZ(0)]"
        />
      ) : (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          onError={() => setVideoError(true)}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform [transform:translateZ(0)]"
        />
      )}

      {/* Subtle directional gradient scrim so overlay copy is AA legible without obscuring the garment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/35 to-[#0B0A09]/45"
      />

      {/* Editorial overlay copy (lower third, keeping centre garment unobstructed) */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-[clamp(1.25rem,4vw,4rem)] pb-[clamp(2rem,5vw,4rem)] pt-24">
        <div ref={copyRef} className="max-w-2xl">
          <p
            data-hero-animate
            className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink"
          >
            Lagos Atelier &middot; Bespoke Couture
          </p>
          <h1
            data-hero-animate
            className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.01em] text-band-ink"
          >
            African Heritage. Global Elegance.
          </h1>
          <p
            data-hero-animate
            className="mt-4 max-w-[48ch] text-base text-band-ink-muted"
          >
            Hand-woven aso-oke, French lace, and architectural tailoring crafted
            to your exact posture.
          </p>

          <div
            data-hero-animate
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-band-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg transition-colors hover:bg-band-gold-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book a consultation</span>
            </a>

            <Link
              href="/collections"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-band-gold bg-band-bg/40 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-ink backdrop-blur-xs transition-colors hover:bg-band-elevated"
            >
              View collections
            </Link>
          </div>
        </div>

        {/* Accessible scroll cue button (offset from bottom-right FloatingWhatsApp) */}
        <div className="mt-6 flex justify-start sm:justify-end sm:pr-40">
          <button
            type="button"
            onClick={handleScrollCue}
            aria-label="Scroll to brand story"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-3 text-xs font-semibold uppercase tracking-[0.2em] text-band-gold-ink transition-colors hover:text-band-gold"
          >
            <span>Scroll</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
