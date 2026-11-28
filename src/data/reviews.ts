/*
 * SAMPLE PLACEHOLDER REVIEWS — TODO(client):
 * Replace every entry below with genuine, verified client testimonials before launch.
 * Never present sample placeholders as real customer feedback.
 */
import type { Review } from "@/types";

const SAMPLE_REVIEWS: Review[] = [
  {
    id: "sample-1",
    author: "Tunde A. (Sample)",
    location: "Victoria Island, Lagos",
    garment: "Royal Ivory Agbada",
    quote:
      "The hand-woven aso-oke held its structure effortlessly throughout our traditional ceremony. The neckline embroidery was understated and exact.",
    rating: 5,
    date: "14/09/2026",
    isPlaceholder: true,
  },
  {
    id: "sample-2",
    author: "Amaka O. (Sample)",
    location: "Ikoyi, Lagos",
    garment: "Heritage Lace Bridal Gown",
    quote:
      "Every fitting felt calm and unhurried. The gold thread through the French lace caught the evening light without feeling heavy.",
    rating: 5,
    date: "02/09/2026",
    isPlaceholder: true,
  },
  {
    id: "sample-3",
    author: "Chidi E. (Sample)",
    location: "Lekki, Lagos",
    garment: "Midnight Three-Piece Suit",
    quote:
      "Sharp shoulder line, breathable wool lining for Lagos weather, and zero adjustments needed on collection day.",
    rating: 5,
    date: "21/08/2026",
    isPlaceholder: true,
  },
  {
    id: "sample-4",
    author: "Zainab B. (Sample)",
    location: "Abuja",
    garment: "Aso-oke Iro and Buba",
    quote:
      "The weave density and the fold of the matching gele were remarkable. Truly heirloom quality.",
    rating: 5,
    date: "11/08/2026",
    isPlaceholder: true,
  },
  {
    id: "sample-5",
    author: "Femi K. (Sample)",
    location: "London / Lagos",
    garment: "Obsidian Brocade Agbada",
    quote:
      "Remote consultation over WhatsApp to final fitting in Lagos was seamless. The tonal brocade reads quietly regal in person.",
    rating: 5,
    date: "29/07/2026",
    isPlaceholder: true,
  },
  {
    id: "sample-6",
    author: "Ngozi N. (Sample)",
    location: "Ikoyi, Lagos",
    garment: "Oxblood Velvet Gown",
    quote:
      "The drape of the silk velvet and the antique-gold beadwork along the neckline made the silhouette unforgettable.",
    rating: 5,
    date: "15/07/2026",
    isPlaceholder: true,
  },
];

export function getReviews(): Review[] {
  return SAMPLE_REVIEWS;
}
