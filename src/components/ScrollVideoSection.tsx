"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { MessageCircle } from "lucide-react";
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

export function ScrollVideoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const useFallbackPoster = prefersReducedMotion || videoError;

  useGSAP(
    () => {
      if (useFallbackPoster) return;
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      return attachScrollVideo({
        container,
        video,
        desktopSrc: "/videos/section.mp4",
        mobileSrc: "/videos/section-mobile.mp4",
        refreshPriority: 0,
        onSetupTimeline: (tl) => {
          if (ctaRef.current) {
            gsap.set(ctaRef.current, { opacity: 0, y: 18 });
            tl.to(
              ctaRef.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out",
              },
              0.65,
            );
          }
        },
      });
    },
    { scope: containerRef, dependencies: [useFallbackPoster] },
  );

  const whatsappHref = buildWhatsAppUrl({
    intent: "custom-order",
    extra: {
      outfitType: "Bridal Gown",
      occasion: "Bridal Commission",
    },
  });

  return (
    <section
      ref={containerRef}
      data-band="dark"
      aria-label="Bridal Embroidery Craft Showcase"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-band-bg text-band-ink"
    >
      {useFallbackPoster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/section-poster-end.jpg"
          alt="Ivory bridal gown with hand-stitched champagne-gold embroidery"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/images/section-poster.jpg"
          onError={() => setVideoError(true)}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform [transform:translateZ(0)]"
        />
      )}

      {/* Directional gradient scrim keeping the centre bridal silhouette clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/25 to-[#0B0A09]/40"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-[clamp(1.25rem,4vw,4rem)] pb-[clamp(2.5rem,6vw,4.5rem)] pt-24">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
            Bridal Craft &middot; Hand Embroidery
          </p>
          <h2 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-band-ink">
            Every stitch placed by hand.
          </h2>
          <p className="mt-3 max-w-[44ch] text-base text-band-ink-muted">
            Metallic champagne-gold thread and micro-beads traced across French
            lace and pure ivory silk.
          </p>

          <div ref={ctaRef} className="mt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-band-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg transition-colors hover:bg-band-gold-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Commission a bridal gown</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
