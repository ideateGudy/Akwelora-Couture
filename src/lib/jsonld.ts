import { isClientPlaceholder, siteConfig } from "@/config/site";
import type { Design, FaqItem, JournalPost } from "@/types";

export function getResolvedSiteUrl(): string {
  return isClientPlaceholder(siteConfig.siteUrl)
    ? "https://akwelora-couture.example"
    : siteConfig.siteUrl.replace(/\/$/, "");
}

export function buildOrganizationJsonLd() {
  const url = getResolvedSiteUrl();
  const hasAddress = !isClientPlaceholder(siteConfig.address);
  const hasPhone = !isClientPlaceholder(siteConfig.phoneTel);
  const hasEmail = !isClientPlaceholder(siteConfig.email);
  const socials = [
    siteConfig.instagram,
    siteConfig.facebook,
    siteConfig.tiktok,
  ].filter((s) => !isClientPlaceholder(s));

  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": hasAddress ? ["Organization", "ClothingStore"] : "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url,
    logo: `${url}/brand/akwelora-monogram-512.svg`,
  };

  if (hasAddress) {
    base.address = {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Lagos",
      addressCountry: "NG",
    };
  }
  if (hasPhone) base.telephone = siteConfig.phoneTel;
  if (hasEmail) base.email = siteConfig.email;
  if (socials.length > 0) base.sameAs = socials;

  return base;
}

export function buildWebSiteJsonLd() {
  const url = getResolvedSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url,
    inLanguage: siteConfig.locale,
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  const url = getResolvedSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function buildProductJsonLd(design: Design) {
  const url = getResolvedSiteUrl();
  const cover = design.gallery.front?.[0];

  const product: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: design.name,
    description: design.description,
    category: design.category,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    url: `${url}/collections/${design.slug}`,
  };

  if (cover) {
    product.image = `${url}${cover.src}`;
  }

  // Only include numeric offers.price when an actual price is set (DESIGN.md §6.12)
  if (typeof design.startingPrice === "number") {
    product.offers = {
      "@type": "Offer",
      price: design.startingPrice,
      priceCurrency: siteConfig.currency,
      availability: "https://schema.org/MadeToOrder",
    };
  }

  return product;
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/\s*\(TODO\(client\):[^)]*\)/g, ""),
      },
    })),
  };
}

export function buildArticleJsonLd(post: JournalPost) {
  const url = getResolvedSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    image: `${url}${post.coverImage.src}`,
    mainEntityOfPage: `${url}/journal/${post.slug}`,
  };
}
