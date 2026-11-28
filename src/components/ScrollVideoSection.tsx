"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { MessageCircle } from "lucide-react";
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
          if (reduceMotion) return;

          let activeTl: gsap.core.Timeline | undefined;
          let rafId = 0;
          let cancelled = false;
          let lastRenderedTime = -1;
          let targetTime = 0;
          let objectUrl: string | null = null;
          const abortController = new AbortController();

          const desiredSrc = isMobile
            ? "/videos/section-mobile.mp4"
            : "/videos/section.mp4";

          const flushSeek = () => {
            rafId = 0;
            if (cancelled || !video.duration || video.seeking) return;
            const maxTime = Math.max(0, video.duration - 0.05);
            const clamped = Math.min(Math.max(targetTime, 0), maxTime);
            if (Math.abs(clamped - lastRenderedTime) >= 0.004) {
              video.currentTime = clamped;
              lastRenderedTime = clamped;
            }
          };

          const scheduleSeek = () => {
            if (!rafId && !cancelled) {
              rafId = window.requestAnimationFrame(flushSeek);
            }
          };

          const onSeeked = () => {
            if (cancelled || !video.duration) return;
            const maxTime = Math.max(0, video.duration - 0.05);
            const clamped = Math.min(Math.max(targetTime, 0), maxTime);
            if (Math.abs(clamped - lastRenderedTime) >= 0.004) {
              scheduleSeek();
            }
          };

          video.addEventListener("seeked", onSeeked);

          const setupScrollTimeline = () => {
            if (cancelled || !video.duration) return;
            video.pause();

            const maxTime = Math.max(0, video.duration - 0.05);
            const state = { time: 0 };

            if (ctaRef.current) {
              gsap.set(ctaRef.current, { opacity: 0, y: 18 });
            }

            activeTl = gsap.timeline({
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=140%",
                pin: true,
                scrub: 0.4,
                anticipatePin: 1,
                refreshPriority: 0,
                invalidateOnRefresh: true,
              },
            });

            activeTl.to(state, {
              time: maxTime,
              ease: "none",
              onUpdate: () => {
                targetTime = state.time;
                scheduleSeek();
              },
            });

            if (ctaRef.current) {
              activeTl.to(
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

            ScrollTrigger.refresh();
          };

          const onLoadedMetadata = () => {
            setupScrollTimeline();
          };

          const loadBufferedVideo = async () => {
            try {
              const res = await fetch(desiredSrc, {
                signal: abortController.signal,
              });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const blob = await res.blob();
              if (cancelled) return;
              objectUrl = URL.createObjectURL(blob);
              video.setAttribute("src", objectUrl);
              video.load();
            } catch (err) {
              if (cancelled || (err instanceof DOMException && err.name === "AbortError")) {
                return;
              }
              if (video.getAttribute("src") !== desiredSrc) {
                video.setAttribute("src", desiredSrc);
                video.load();
              }
            }
          };

          video.addEventListener("loadedmetadata", onLoadedMetadata, {
            once: true,
          });
          void loadBufferedVideo();

          return () => {
            cancelled = true;
            abortController.abort();
            video.removeEventListener("loadedmetadata", onLoadedMetadata);
            video.removeEventListener("seeked", onSeeked);
            if (rafId) {
              window.cancelAnimationFrame(rafId);
            }
            activeTl?.scrollTrigger?.kill();
            activeTl?.kill();
            activeTl = undefined;
            if (objectUrl) {
              URL.revokeObjectURL(objectUrl);
              objectUrl = null;
            }
          };
        },
      );

      return () => {
        mm.revert();
      };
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
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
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
