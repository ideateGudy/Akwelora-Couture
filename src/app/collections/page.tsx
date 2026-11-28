import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionsClient } from "@/components/CollectionsClient";
import { JsonLd } from "@/components/JsonLd";
import { getDesignFilterOptions, getDesigns } from "@/data/designs";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore bespoke agbada, senator sets, tailored suits, evening gowns, bridal wear, and occasion attire from Akwelora Couture.",
};

function CollectionsSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3rem,6vw,5rem)]">
      <div className="h-10 w-48 animate-pulse rounded-[2px] bg-surface-muted" />
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] w-full animate-pulse rounded-[2px] bg-surface-muted"
          />
        ))}
      </div>
    </div>
  );
}

export default function CollectionsPage() {
  const designs = getDesigns();
  const filterOptions = getDesignFilterOptions();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Collections", path: "/collections" },
        ])}
      />
      <Suspense fallback={<CollectionsSkeleton />}>
        <CollectionsClient designs={designs} filterOptions={filterOptions} />
      </Suspense>
    </>
  );
}
