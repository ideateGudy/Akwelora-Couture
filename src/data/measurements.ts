import type { MeasurementGuide } from "@/types";

const MEN_GUIDE: MeasurementGuide = {
  audience: "Men",
  intro:
    "Wear a fitted shirt and trousers without bulky pockets. Stand naturally with arms relaxed at your sides. All measurements are confirmed by our cutters during your fitting.",
  tips: [
    "Use a flexible, non-stretch tailor's tape held snug but never tight.",
    "Ask a friend or local tailor to read the tape while you look straight ahead.",
    "Keep two fingers of ease under the tape for collar and chest comfort.",
  ],
  items: [
    {
      id: "neck",
      name: "Neck / Collar",
      code: "M1",
      instructions: "Measure around the base of the neck where a senator or shirt collar sits.",
      tip: "Slip one finger inside the tape for comfortable breathing room.",
    },
    {
      id: "shoulder",
      name: "Shoulder Width",
      code: "M2",
      instructions: "Measure across the upper back from the outer edge of one shoulder bone to the other.",
      tip: "Follow the slight natural curve across the top of the back.",
    },
    {
      id: "chest",
      name: "Chest",
      code: "M3",
      instructions: "Wrap the tape horizontally around the fullest part of the chest, under the arms.",
      tip: "Breathe normally and keep the tape level across your back.",
    },
    {
      id: "waist",
      name: "Waist",
      code: "M4",
      instructions: "Measure around your natural waistline where you wear tailored trousers.",
      tip: "Do not pull your stomach in; stand relaxed.",
    },
    {
      id: "sleeve",
      name: "Sleeve Length",
      code: "M5",
      instructions: "Measure from the outer shoulder point down a slightly bent arm to the wrist bone.",
      tip: "For agbada robes, we also confirm full wing span at fitting.",
    },
    {
      id: "tunic-length",
      name: "Kaftan / Senator Length",
      code: "M6",
      instructions: "Measure straight down from the base of the neck at the shoulder to your desired hem.",
      tip: "Traditional senator tunics typically finish mid-thigh to just above the knee.",
    },
    {
      id: "inseam",
      name: "Trouser Inseam & Outseam",
      code: "M7",
      instructions: "Measure outseam from trouser waistband to ankle; inseam from crotch seam to ankle.",
      tip: "Wear the dress shoes or loafers you plan to pair with the outfit.",
    },
  ],
};

const WOMEN_GUIDE: MeasurementGuide = {
  audience: "Women",
  intro:
    "Wear well-fitting undergarments similar to what you plan to wear with your gown or iro and buba. Stand upright and relaxed. Final measurements are always verified at your atelier fitting.",
  tips: [
    "Use a flexible fibreglass tape and keep it parallel to the floor for circumferences.",
    "Tie a thin ribbon around your natural waist first as a consistent reference point.",
    "Measure heel height separately if commissioning a floor-length gown.",
  ],
  items: [
    {
      id: "bust",
      name: "Bust",
      code: "W1",
      instructions: "Measure horizontally around the fullest part of the bust across the shoulder blades.",
      tip: "Wear the exact foundation garment intended for your outfit.",
    },
    {
      id: "underbust",
      name: "Underbust",
      code: "W2",
      instructions: "Measure snugly directly beneath the bust around the ribcage.",
      tip: "Essential for structured corset bodices and off-the-shoulder gowns.",
    },
    {
      id: "waist",
      name: "Natural Waist",
      code: "W3",
      instructions: "Measure the narrowest part of your torso above the hip bone.",
      tip: "Keep the tape level without compressing the skin.",
    },
    {
      id: "hips",
      name: "Hips",
      code: "W4",
      instructions: "Measure around the fullest part of the hips and seat with feet together.",
      tip: "Typically 18–22 cm below the natural waist.",
    },
    {
      id: "shoulder-to-waist",
      name: "Shoulder to Waist",
      code: "W5",
      instructions: "Measure from the top of the shoulder over the bust point down to the natural waist.",
      tip: "Helps balance bodice proportion on asymmetric and sweetheart necklines.",
    },
    {
      id: "sleeve",
      name: "Sleeve Length",
      code: "W6",
      instructions: "Measure from the shoulder tip along a gently bent arm to the wrist.",
      tip: "Also note upper-arm circumference for fitted French lace sleeves.",
    },
    {
      id: "hollow-to-hem",
      name: "Hollow to Hem",
      code: "W7",
      instructions: "Measure straight down from the collarbone hollow to the floor with heels on.",
      tip: "Note your heel height in centimetres or inches during consultation.",
    },
  ],
};

export function getMeasurementGuide(audience: "Men" | "Women"): MeasurementGuide {
  return audience === "Men" ? MEN_GUIDE : WOMEN_GUIDE;
}
