export const TODO_CLIENT = "TODO(client)" as const;

export function isClientPlaceholder(value: string | number | undefined): boolean {
  return value === TODO_CLIENT || value === undefined || value === "";
}

export const siteConfig = {
  name: "Akwelora Couture",
  tagline: "African Heritage. Global Elegance.",
  description:
    "Luxury bespoke fashion house in Lagos, Nigeria, crafting bespoke traditional African and contemporary Western outfits for men and women.",
  locale: "en-NG",
  currency: "NGN",
  siteUrl: TODO_CLIENT, // TODO(client): production domain e.g. https://akweloracouture.com
  whatsapp: TODO_CLIENT, // TODO(client): WhatsApp number in international format without +, e.g. 2348012345678
  phoneDisplay: TODO_CLIENT, // TODO(client): e.g. +234 801 234 5678
  phoneTel: TODO_CLIENT, // TODO(client): e.g. +2348012345678
  email: TODO_CLIENT, // TODO(client): studio contact email
  address: TODO_CLIENT, // TODO(client): Lagos atelier street address
  openingHours: TODO_CLIENT, // TODO(client): atelier appointment hours
  instagram: TODO_CLIENT, // TODO(client): full Instagram profile URL
  facebook: TODO_CLIENT, // TODO(client): full Facebook page URL
  tiktok: TODO_CLIENT, // TODO(client): full TikTok profile URL
  googleReviewUrl: TODO_CLIENT, // TODO(client): Google Business review link
  rating: TODO_CLIENT as string | number, // TODO(client): verified Google rating (e.g. 4.9)
  reviewCount: TODO_CLIENT as string | number, // TODO(client): verified Google review count
  mapEmbed: TODO_CLIENT, // TODO(client): Google Maps embed URL (loaded only behind cookie consent)
  legalEntity: TODO_CLIENT, // TODO(client): registered Nigerian company / business name
  registeredAddress: TODO_CLIENT, // TODO(client): registered legal address
  privacyEmail: TODO_CLIENT, // TODO(client): privacy / data-protection contact email
} as const;

let warnedPlaceholders = false;

export function warnMissingClientConfig(): void {
  if (process.env.NODE_ENV !== "development" || warnedPlaceholders) return;
  warnedPlaceholders = true;

  const missing = Object.entries(siteConfig)
    .filter(([, value]) => value === TODO_CLIENT)
    .map(([key]) => key);

  if (missing.length > 0) {
    console.warn(
      `[Akwelora Couture] Pending TODO(client) values in src/config/site.ts: ${missing.join(", ")}`,
    );
  }
}
