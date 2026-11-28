import type { MetadataRoute } from "next";
import { getDesigns } from "@/data/designs";
import { getJournalPosts } from "@/data/journal";
import { getResolvedSiteUrl } from "@/lib/jsonld";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getResolvedSiteUrl();

  const staticRoutes = [
    "",
    "/collections",
    "/bespoke-process",
    "/about",
    "/book-a-fitting",
    "/contact",
    "/journal",
    "/faq",
    "/size-guide",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const designRoutes = getDesigns().map((design) => ({
    url: `${baseUrl}/collections/${design.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const journalRoutes = getJournalPosts().map((post) => ({
    url: `${baseUrl}/journal/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...designRoutes, ...journalRoutes];
}
