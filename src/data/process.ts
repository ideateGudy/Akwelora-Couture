/*
 * TODO(client): Confirm indicative timeframes for each bespoke step.
 */
import type { ProcessStep } from "@/types";

const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    slug: "consultation",
    title: "Consultation",
    summary: "A private conversation to define your occasion, silhouette, and timeline.",
    details:
      "We begin on WhatsApp or in our Lagos atelier by understanding the event, dress code, and aesthetic direction—whether traditional heritage, contemporary Western tailoring, or a fusion of both.",
    timeframe: "Day 1 (TODO(client))",
    image: {
      src: "/images/process/step-consultation.webp",
      alt: "Open leather sketchbook with gold pencil and fanned fabric swatches on a dark desk",
      width: 864,
      height: 1152,
    },
  },
  {
    stepNumber: 2,
    slug: "design-and-fabric",
    title: "Design and Fabric Selection",
    summary: "Curating cloth, embroidery motifs, and proportion tailored to you.",
    details:
      "Select from hand-woven aso-oke, jacquard brocade, French lace, pure silk, and velvet. We finalise neckline geometry, embroidery density, and lining weight before cutting.",
    timeframe: "Week 1 (TODO(client))",
    image: {
      src: "/images/process/step-design-fabric.webp",
      alt: "Fabric bolts in ivory, black, bronze, and oxblood with swatches on a dark table",
      width: 864,
      height: 1152,
    },
  },
  {
    stepNumber: 3,
    slug: "measurements",
    title: "Measurements",
    summary: "Precision anatomical measurements for an effortless, unforced drape.",
    details:
      "Our cutters record posture, shoulder slope, and proportion measurements in-studio, or guide remote clients step by step.",
    timeframe: "Week 1 (TODO(client))",
    image: {
      src: "/images/process/step-measurements.webp",
      alt: "Brass-tipped measuring tape coiled beside tailor's chalk and pins on dark wool",
      width: 864,
      height: 1152,
    },
  },
  {
    stepNumber: 4,
    slug: "first-fitting",
    title: "First Fitting",
    summary: "Evaluating structure, sleeve pitch, and garment balance in basted form.",
    details:
      "Before permanent stitching and dense embroidery are locked in, you try the basted garment so we can refine shoulder line, waist suppression, and hem fall.",
    timeframe: "Week 2–3 (TODO(client))",
    image: {
      src: "/images/process/step-fitting.webp",
      alt: "Half-finished tailored jacket pinned and basted on a dress form with tailor's chalk lines",
      width: 864,
      height: 1152,
    },
  },
  {
    stepNumber: 5,
    slug: "finishing",
    title: "Second Fitting & Hand Finishing",
    summary: "Hand-stitched embroidery, beadwork, and silk lining completion.",
    details:
      "Artisans complete metallic threadwork, bead placement, pick-stitching, and final pressing, followed by a second fitting to confirm comfort in motion.",
    timeframe: "Week 3–5 (TODO(client))",
    image: {
      src: "/images/process/step-finishing.webp",
      alt: "Needle threaded with champagne-gold thread resting in ivory embroidery",
      width: 864,
      height: 1152,
    },
  },
  {
    stepNumber: 6,
    slug: "delivery",
    title: "Delivery",
    summary: "Presented in protective garment packaging at our Lagos atelier or via courier.",
    details:
      "Your finished commission is steamed, inspected, and presented in breathable couture packaging for collection or insured domestic and international dispatch.",
    timeframe: "Week 4–6+ (TODO(client))",
    image: {
      src: "/images/process/step-delivery.webp",
      alt: "Obsidian garment box with champagne-gold ribbon beside folded ivory cloth",
      width: 864,
      height: 1152,
    },
  },
];

export function getProcessSteps(): ProcessStep[] {
  return PROCESS_STEPS;
}
