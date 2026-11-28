"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowDown, MessageCircle } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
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
      if (useFallbackPoster) return;
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 767px)",
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, reduceMotion } = context.conditions ?? {};

          if (reduceMotion) {
            return;
          }

          let activeTl: gsap.core.Timeline | undefined;
          let rafId = 0;
          let cancelled = false;
          let lastRenderedTime = -1;
          let targetTime = 0;

          const desiredSrc = isMobile
            ? "/videos/hero-mobile.mp4"
            : "/videos/hero.mp4";

          if (video.getAttribute("src") !== desiredSrc) {
            video.setAttribute("src", desiredSrc);
            video.load();
          }

          const renderFrame = () => {
            rafId = 0;
            if (cancelled || !video.duration) return;
            const maxTime = Math.max(0, video.duration - 0.05);
            const clamped = Math.min(Math.max(targetTime, 0), maxTime);
            if (Math.abs(clamped - lastRenderedTime) >= 1 / 30) {
              video.currentTime = clamped;
              lastRenderedTime = clamped;
            }
          };

          const setupScrollTimeline = () => {
            if (cancelled || !video.duration) return;

            window.scrollTo({ top: 0, behavior: "instant" });

            const maxTime = Math.max(0, video.duration - 0.05);
            const state = { time: 0 };

            activeTl = gsap.timeline({
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=140%",
                pin: true,
                scrub: true,
                anticipatePin: 1,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              },
            });

            activeTl.to(state, {
              time: maxTime,
              ease: "none",
              onUpdate: () => {
                targetTime = state.time;
                if (!rafId) {
                  rafId = window.requestAnimationFrame(renderFrame);
                }
              },
            });

            if (copyRef.current) {
              activeTl.to(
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

            ScrollTrigger.refresh();
          };

          const onLoadedMetadata = () => {
            setupScrollTimeline();
          };

          if (video.readyState >= 1 && video.duration) {
            setupScrollTimeline();
          } else {
            video.addEventListener("loadedmetadata", onLoadedMetadata, {
              once: true,
            });
          }

          return () => {
            cancelled = true;
            video.removeEventListener("loadedmetadata", onLoadedMetadata);
            if (rafId) {
              window.cancelAnimationFrame(rafId);
            }
            activeTl?.scrollTrigger?.kill();
            activeTl?.kill();
            activeTl = undefined;
          };
        },
      );

      return () => {
        mm.revert();
      };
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
          className="absolute inset-0 h-full w-full object-cover object-center"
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
          className="absolute inset-0 h-full w-full object-cover object-center"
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
            Lagos Atelier &middot; Bespoke Couture
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.01em] text-band-ink">
            African Heritage. Global Elegance.
          </h1>
          <p className="mt-4 max-w-[48ch] text-base text-band-ink-muted">
            Hand-woven aso-oke, French lace, and architectural tailoring crafted
            to your exact posture.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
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
