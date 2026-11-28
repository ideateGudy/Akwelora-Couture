/*
 * TODO(client): Supply the Creative Director / Founder's name, biography,
 * atelier founding year, and any verified credentials before launch.
 * Never fabricate awards, press mentions, or biographical claims.
 */
import { TODO_CLIENT } from "@/config/site";

export const aboutData = {
  eyebrow: "The House · Lagos, Nigeria",
  headline: "African Heritage. Global Elegance.",
  story: [
    "Akwelora Couture is a Lagos bespoke fashion house dedicated to traditional African ceremonial attire and contemporary Western tailoring for men and women.",
    "Every commission begins with cloth chosen for climate, structure, and longevity—hand-woven aso-oke, tonal jacquard brocade, corded French lace, pure silk, and silk velvet—shaped through individual pattern drafting and unhurried fittings.",
  ],
  heroImage: {
    src: "/images/about/atelier-hero.webp",
    alt: "Quiet Lagos couture studio with cutting table, dress forms, and folded fabric bolts",
  },
  craftValues: [
    {
      title: "Heritage Textiles",
      description:
        "Hand-woven aso-oke and tonal brocades sourced for clean vertical drape and heirloom weight.",
    },
    {
      title: "Contemporary Fabrics",
      description:
        "Corded French lace, fine wool-silk blends, and pure silk velvet selected for breathable structure.",
    },
    {
      title: "Hand-Stitched Finishing",
      description:
        "Raised metallic threadwork, coral-bead trim, and hand pick-stitching completed on the atelier bench.",
    },
    {
      title: "Made to Measure",
      description:
        "Individual patterns drafted around your posture and refined across dedicated fittings.",
    },
  ],
  designer: {
    name: TODO_CLIENT, // TODO(client): Creative Director / Founder name
    role: "Creative Direction & Bespoke Tailoring",
    bio: "Our Lagos atelier is led by a dedication to quiet precision—uniting West African ceremonial dress codes with international tailoring discipline. Full designer biography and studio heritage notes coming soon.",
    image: {
      src: "/images/about/atelier-detail.webp",
      alt: "Tailor's cutting desk with shears, gold thread spools, sketchbook, and pattern paper",
    },
  },
} as const;
