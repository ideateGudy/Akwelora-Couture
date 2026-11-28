"use client";

import { gsap, ScrollTrigger } from "./gsap";

export interface RevealOptions {
  /** Y offset in px (clamped to <= 24px per DESIGN.md §4). Default: 20 */
  y?: number;
  /** Duration in seconds (0.5 - 0.7s per DESIGN.md §4). Default: 0.6 */
  duration?: number;
  /** Stagger in seconds (<= 0.08s per DESIGN.md §4). Default: 0.06 */
  stagger?: number;
  /** ScrollTrigger start position. Default: "top 88%" */
  start?: string;
}

/**
 * Self-healing scroll reveal within the Akwelora motion budget:
 * - translateY <= 24px, 500-700ms, power2.out, stagger <= 80ms
 * - Only animates transform and opacity
 * - Respects prefers-reduced-motion: reduce (instant visible state)
 * - Handles onEnter, onEnterBack, and an onRefresh viewport check so no
 *   element remains stuck at opacity: 0 after client-side navigation.
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  options: RevealOptions = {},
): () => void {
  if (typeof window === "undefined") return () => {};

  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return () => {};

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) {
    gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
    return () => {};
  }

  const yOffset = Math.min(Math.max(options.y ?? 20, 0), 24);
  const duration = Math.min(Math.max(options.duration ?? 0.6, 0.5), 0.7);
  const stagger = Math.min(Math.max(options.stagger ?? 0.06, 0), 0.08);
  const start = options.start ?? "top 88%";

  const triggers: ScrollTrigger[] = [];

  const revealElement = (el: HTMLElement, delay = 0) => {
    if (el.dataset.revealed === "true") return;
    el.dataset.revealed = "true";
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(el, { clearProps: "transform" });
      },
    });
  };

  elements.forEach((el, index) => {
    delete el.dataset.revealed;
    const rect = el.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.92;

    if (alreadyInView) {
      el.dataset.revealed = "true";
      gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    gsap.set(el, { opacity: 0, y: yOffset });

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => revealElement(el, Math.min(index * stagger, 0.24)),
      onEnterBack: () => revealElement(el, 0),
      onLeave: () => revealElement(el, 0),
      onRefresh: (self) => {
        const r = el.getBoundingClientRect();
        if (self.progress > 0 || r.top < window.innerHeight * 0.92) {
          revealElement(el, 0);
        }
      },
    });

    triggers.push(st);
  });

  return () => {
    triggers.forEach((st) => st.kill());
    elements.forEach((el) => {
      gsap.killTweensOf(el);
      delete el.dataset.revealed;
    });
  };
}
