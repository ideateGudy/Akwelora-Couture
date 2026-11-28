export const DESIGN_CATEGORIES = [
  "Agbada",
  "Senator and Native Wear",
  "Men's Suits",
  "Women's Dresses and Gowns",
  "Bridal Wear",
  "Occasion Wear",
] as const;

export type DesignCategory = (typeof DESIGN_CATEGORIES)[number];

export const AUDIENCES = ["Men", "Women", "Unisex"] as const;

export type Audience = (typeof AUDIENCES)[number];

export const GALLERY_CATEGORIES = [
  "front",
  "back",
  "fabric",
  "embroidery",
  "styling",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Design {
  slug: string;
  name: string;
  category: DesignCategory;
  audience: Audience;
  occasion: string[];
  fabric: string[];
  startingPrice: number | "on-request";
  leadTime: string;
  description: string;
  features: string[];
  isNew?: boolean;
  createdAt: string;
  featured: boolean;
  published: boolean;
  gallery: Partial<Record<GalleryCategory, GalleryImage[]>>;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  garment: string;
  quote: string;
  rating: number;
  date: string;
  isPlaceholder: true;
}

export type JournalCategory = "Lookbook" | "Craft" | "Style Notes";

export interface JournalPost {
  slug: string;
  title: string;
  category: JournalCategory;
  excerpt: string;
  publishedAt: string;
  author: string;
  coverImage: GalleryImage;
  inlineImage: GalleryImage;
  pullQuote?: string;
  body: string[];
}

export type FaqGroup =
  | "Ordering and process"
  | "Fabrics and care"
  | "Fittings and measurements"
  | "Pricing and payment"
  | "Delivery and international orders"
  | "Privacy";

export interface FaqItem {
  id: string;
  group: FaqGroup;
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: number;
  slug: string;
  title: string;
  summary: string;
  details: string;
  timeframe: string;
  image: GalleryImage;
}

export interface MeasurementItem {
  id: string;
  name: string;
  code: string;
  instructions: string;
  tip: string;
}

export interface MeasurementGuide {
  audience: "Men" | "Women";
  intro: string;
  tips: string[];
  items: MeasurementItem[];
}

export interface PricingFactor {
  title: string;
  description: string;
}
