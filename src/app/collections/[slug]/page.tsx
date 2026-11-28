import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DesignDetailClient } from "@/components/DesignDetailClient";
import { JsonLd } from "@/components/JsonLd";
import {
  getDesignBySlug,
  getDesigns,
  getRelatedDesigns,
} from "@/data/designs";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return getDesigns().map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) {
    return { title: "Design Not Found" };
  }
  return {
    title: design.name,
    description: design.description,
    openGraph: {
      title: `${design.name} | Akwelora Couture`,
      description: design.description,
    },
  };
}

async function DesignDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) notFound();

  const related = getRelatedDesigns(design, 3);
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/collections" },
          { name: design.name, path: `/collections/${design.slug}` },
        ])}
      />
      <JsonLd data={buildProductJsonLd(design)} />
      <DesignDetailClient design={design} related={related} />
    </>
  );
}

export default function DesignDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-16">
          <div className="h-96 animate-pulse rounded-[2px] bg-surface-muted" />
        </div>
      }
    >
      <DesignDetailLoader params={params} />
    </Suspense>
  );
}
