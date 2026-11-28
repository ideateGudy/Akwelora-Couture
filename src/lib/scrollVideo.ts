"use client";

import { gsap, ScrollTrigger } from "./gsap";

export interface ScrollVideoOptions {
  container: HTMLElement;
  video: HTMLVideoElement;
  desktopSrc: string;
  mobileSrc: string;
  refreshPriority?: number;
  scrollToTopOnSetup?: boolean;
  onSetupTimeline?: (tl: gsap.core.Timeline) => void;
}

/**
 * Attaches a GSAP ScrollTrigger-pinned video scrubber with:
 * - In-memory Blob preloading (eliminates HTTP range-request stalls)
 * - Mobile hardware-decoder warm-up (muted play/pause on metadata & first touch)
 * - Seek-collision guard (video.seeking + seeked drain) to prevent skipped/frozen frames
 * - Smooth scrub interpolation and automatic cleanup
 */
export function attachScrollVideo({
  container,
  video,
  desktopSrc,
  mobileSrc,
  refreshPriority = 0,
  scrollToTopOnSetup = false,
  onSetupTimeline,
}: ScrollVideoOptions): () => void {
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
      let warmedUp = false;
      let lastRenderedTime = -1;
      let targetTime = 0;
      let objectUrl: string | null = null;
      const abortController = new AbortController();

      const desiredSrc = isMobile ? mobileSrc : desktopSrc;

      const warmUpDecoder = () => {
        if (cancelled || warmedUp) return;
        warmedUp = true;
        video.muted = true;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (!cancelled) {
                video.pause();
                scheduleSeek();
              }
            })
            .catch(() => {
              warmedUp = false;
            });
        }
      };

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

      const onFirstTouch = () => {
        warmUpDecoder();
      };
      if (isMobile) {
        window.addEventListener("touchstart", onFirstTouch, {
          once: true,
          passive: true,
        });
      }

      const setupScrollTimeline = () => {
        if (cancelled || !video.duration) return;

        if (scrollToTopOnSetup) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }

        video.pause();
        warmUpDecoder();

        const maxTime = Math.max(0, video.duration - 0.05);
        const state = { time: 0 };

        activeTl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: isMobile ? 0.35 : 0.45,
            anticipatePin: 1,
            refreshPriority,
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

        onSetupTimeline?.(activeTl);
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
          if (
            cancelled ||
            (err instanceof DOMException && err.name === "AbortError")
          ) {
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
        window.removeEventListener("touchstart", onFirstTouch);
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
}
