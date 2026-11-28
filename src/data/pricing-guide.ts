import type { PricingFactor } from "@/types";

const PRICING_FACTORS: PricingFactor[] = [
  {
    title: "Fabric Provenance & Grade",
    description:
      "Hand-woven aso-oke strips, Italian wool-silk, corded French lace, and pure silk velvet each carry distinct material costs and cutting requirements.",
  },
  {
    title: "Embroidery & Beadwork Density",
    description:
      "The surface area, metallic thread weight, and hours of hand-stitched scrollwork or coral bead placement directly shape the commission.",
  },
  {
    title: "Architectural Construction",
    description:
      "Full-canvas suit tailoring, three-piece agbada layering, and internal bridal corsetry require specialist pattern drafting and multiple fittings.",
  },
  {
    title: "Timeline & Fittings",
    description:
      "Standard atelier lead times allow calm, sequential handwork. Expedited timelines may require dedicated bench allocation.",
  },
];

export function getPricingFactors(): PricingFactor[] {
  return PRICING_FACTORS;
}
