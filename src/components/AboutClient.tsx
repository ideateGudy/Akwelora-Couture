"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/reveal";
import { isClientPlaceholder } from "@/config/site";
import type { aboutData as AboutDataType } from "@/data/about";

export function AboutClient({ data }: { data: typeof AboutDataType }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      const targets = rootRef.current.querySelectorAll("[data-reveal]");
      return revealOnScroll(targets);
    },
    { scope: rootRef },
  );

  const hasDesignerName = !isClientPlaceholder(data.designer.name);

  return (
    <div ref={rootRef}>
      {/* Brand Story Header */}
      <section className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] pt-[clamp(3.5rem,7vw,6rem)] pb-14 border-b border-border">
        <p
          data-reveal
          className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
        >
          {data.eyebrow}
        </p>
        <h1
          data-reveal
          className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink"
        >
          {data.headline}
        </h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            {data.story.map((para) => (
              <p
                key={para}
                data-reveal
                className="text-base leading-[1.65] text-ink-muted"
              >
                {para}
              </p>
            ))}
          </div>
          <div data-reveal className="lg:col-span-7">
            <div className="aspect-video w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.heroImage.src}
                alt={data.heroImage.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craft Values */}
      <section
        aria-labelledby="craft-values-heading"
        className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4rem,8vw,7rem)] border-b border-border"
      >
        <p
          data-reveal
          className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
        >
          Materials &amp; Discipline
        </p>
        <h2
          id="craft-values-heading"
          data-reveal
          className="mt-3 font-display text-2xl font-normal text-ink"
        >
          Craft Values
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.craftValues.map((item) => (
            <div
              key={item.title}
              data-reveal
              className="rounded-[2px] border border-border bg-surface-elevated p-6"
            >
              <h3 className="font-display text-lg font-normal text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About the Designer (faceless atelier image, honest placeholder) */}
      <section
        aria-labelledby="designer-heading"
        className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.designer.image.src}
                alt={data.designer.image.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              About the Designer
            </p>
            <h2
              id="designer-heading"
              data-reveal
              className="mt-3 font-display text-2xl font-normal text-ink"
            >
              {hasDesignerName ? data.designer.name : "The Creative Director"}
            </h2>
            <p
              data-reveal
              className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted"
            >
              {data.designer.role}
            </p>
            <p
              data-reveal
              className="mt-5 max-w-[58ch] text-base leading-[1.65] text-ink-muted"
            >
              {data.designer.bio}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
