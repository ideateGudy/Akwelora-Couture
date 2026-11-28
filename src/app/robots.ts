import type { MetadataRoute } from "next";
import { getResolvedSiteUrl } from "@/lib/jsonld";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getResolvedSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
