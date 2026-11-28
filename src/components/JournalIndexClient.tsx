"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatLocalDate } from "@/lib/format";
import type { JournalCategory, JournalPost } from "@/types";

const CATEGORIES: ("All" | JournalCategory)[] = [
  "All",
  "Lookbook",
  "Craft",
  "Style Notes",
];

function computeReadMinutes(body: string[]): number {
  const words = body.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function JournalIndexClient({ posts }: { posts: JournalPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | JournalCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
            Editorial &middot; Lookbook
          </p>
          <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
            The Akwelora Journal
          </h1>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted">
            Notes on Nigerian textile craft, bespoke tailoring discipline, and
            ceremonial dressing.
          </p>
        </div>

        {/* Category chips */}
        <div
          role="group"
          aria-label="Filter journal by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-gold bg-gold text-[#14110C]"
                    : "border-border bg-surface-elevated text-ink hover:border-gold"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured lead post */}
      {featured && (
        <article className="mt-12 grid items-center gap-8 border-b border-border pb-14 lg:grid-cols-12 lg:gap-14">
          <Link
            href={`/journal/${featured.slug}`}
            className="block aspect-video overflow-hidden rounded-[2px] border border-border bg-surface-muted lg:col-span-7"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured.coverImage.src}
              alt={featured.coverImage.alt}
              className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </Link>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              <span className="font-semibold uppercase tracking-[0.18em] text-gold-ink">
                {featured.category}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>{formatLocalDate(featured.publishedAt)}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{computeReadMinutes(featured.body)} min read</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-normal leading-[1.12] text-ink">
              <Link
                href={`/journal/${featured.slug}`}
                className="hover:text-gold-ink"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-ink-muted">
              {featured.excerpt}
            </p>
            <Link
              href={`/journal/${featured.slug}`}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink hover:text-ink"
            >
              <span>Read article</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      )}

      {/* Remaining posts grid */}
      {rest.length > 0 && (
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-[2px] border border-border bg-surface-elevated"
            >
              <Link
                href={`/journal/${post.slug}`}
                className="block aspect-video w-full overflow-hidden bg-surface-muted"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage.src}
                  alt={post.coverImage.alt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                    <span className="font-semibold uppercase tracking-[0.16em] text-gold-ink">
                      {post.category}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{formatLocalDate(post.publishedAt)}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-normal leading-[1.2] text-ink">
                    <Link
                      href={`/journal/${post.slug}`}
                      className="hover:text-gold-ink"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/journal/${post.slug}`}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink hover:text-ink"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
