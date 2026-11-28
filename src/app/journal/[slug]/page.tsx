import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { getJournalPostBySlug, getJournalPosts } from "@/data/journal";
import { formatLocalDate } from "@/lib/format";
import { buildArticleJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return getJournalPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

function computeReadMinutes(body: string[]): number {
  const words = body.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

async function JournalArticleLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) notFound();

  const related = getJournalPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="w-full">
      <JsonLd data={buildArticleJsonLd(post)} />
      <article className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3rem,6vw,5rem)]">
        <Link
          href="/journal"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Journal</span>
        </Link>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <span className="font-semibold uppercase tracking-[0.18em] text-gold-ink">
              {post.category}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{formatLocalDate(post.publishedAt)}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{computeReadMinutes(post.body)} min read</span>
            <span aria-hidden="true">&middot;</span>
            <span>By {post.author}</span>
          </div>
          <h1 className="mt-4 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink sm:text-[clamp(2.25rem,3.6vw,3.25rem)]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-[1.6] text-ink-muted">
            {post.excerpt}
          </p>
        </header>

        <div className="mt-10 aspect-video max-w-5xl overflow-hidden rounded-[2px] border border-border bg-surface-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="max-w-[68ch] space-y-6 text-base leading-[1.75] text-ink-muted lg:col-span-7">
            {post.body.map((paragraph, index) => (
              <div key={paragraph.slice(0, 24) + index}>
                <p>{paragraph}</p>
                {index === 0 && post.pullQuote && (
                  <blockquote className="my-8 border-l-2 border-gold pl-6 font-display text-xl leading-[1.35] text-ink">
                    &ldquo;{post.pullQuote}&rdquo;
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-border bg-surface-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.inlineImage.src}
                alt={post.inlineImage.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </aside>
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-journal-heading"
            className="mt-20 border-t border-border pt-14"
          >
            <h2
              id="related-journal-heading"
              className="font-display text-xl font-normal text-ink"
            >
              Continue Reading
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/journal/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[2px] border border-border bg-surface-elevated p-6 transition-colors hover:border-gold"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                      {item.category} &middot;{" "}
                      {formatLocalDate(item.publishedAt)}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-normal text-ink group-hover:text-gold-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                    <span>Read article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <CtaBand />
    </div>
  );
}

export default function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-16">
          <div className="h-80 animate-pulse rounded-[2px] bg-surface-muted" />
        </div>
      }
    >
      <JournalArticleLoader params={params} />
    </Suspense>
  );
}
