/*
 * TODO(client): Review and confirm all design descriptions, lead times,
 * occasions, fabrics, and starting prices (currently "on-request").
 */
import type {
  Audience,
  Design,
  DesignCategory,
  GalleryCategory,
  GalleryImage,
} from "@/types";

function makeRealGallery(
  slug: string,
  name: string,
  fabricNote: string,
  embroideryNote: string,
): Partial<Record<GalleryCategory, GalleryImage[]>> {
  const isLargerStyling = slug === "aso-ebi-wedding-guest-gown";
  return {
    front: [
      {
        src: `/images/collections/${slug}/front-1.webp`,
        alt: `${name} — full-length straight-on front view on a dress form`,
        width: 864,
        height: 1152,
      },
    ],
    back: [
      {
        src: `/images/collections/${slug}/back-1.webp`,
        alt: `${name} — full-length straight-on back view showing drape and tailoring`,
        width: 864,
        height: 1152,
      },
    ],
    fabric: [
      {
        src: `/images/collections/${slug}/fabric-1.webp`,
        alt: `${name} — close-up of ${fabricNote}`,
        width: 1024,
        height: 1024,
      },
    ],
    embroidery: [
      {
        src: `/images/collections/${slug}/embroidery-1.webp`,
        alt: `${name} — macro detail of ${embroideryNote}`,
        width: 1024,
        height: 1024,
      },
    ],
    styling: [
      {
        src: `/images/collections/${slug}/styling-1.webp`,
        alt: `${name} — three-quarter editorial atelier styling`,
        width: isLargerStyling ? 896 : 864,
        height: isLargerStyling ? 1200 : 1152,
      },
    ],
  };
}

const DESIGNS: Design[] = [
  {
    slug: "royal-ivory-agbada",
    name: "Royal Ivory Agbada",
    category: "Agbada",
    audience: "Men",
    occasion: ["Traditional Wedding", "Chieftaincy", "Gala"],
    fabric: ["Hand-woven Aso-oke"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Three-piece Nigerian agbada cut in ivory hand-woven aso-oke with champagne-gold geometric and floral scrollwork radiating from the neckline and chest panel.",
    features: [
      "Three-piece ensemble: wide-sleeved robe, kaftan top, and tapered trousers",
      "Hand-stitched champagne-gold neckline and chest panel embroidery",
      "Gold-edged sleeve borders and hem finishing",
    ],
    isNew: true,
    createdAt: "2026-10-15",
    featured: true,
    published: true,
    gallery: makeRealGallery("royal-ivory-agbada", "Royal Ivory Agbada", "ivory hand-woven aso-oke with metallic gold weft", "champagne-gold hand-stitched neckline scrollwork"),
  },
  {
    slug: "obsidian-brocade-agbada",
    name: "Obsidian Brocade Agbada",
    category: "Agbada",
    audience: "Men",
    occasion: ["Evening Gala", "Traditional Wedding", "Milestone Celebration"],
    fabric: ["Jacquard Brocade"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Three-piece agbada in black jacquard brocade with a subtle tonal damask pattern, finished with a champagne-gold embroidered neckline band and fine gold piping.",
    features: [
      "Tonal black damask jacquard brocade with structured drape",
      "Champagne-gold embroidered neckline band and chest panel",
      "Fine gold piping along sleeve edges and robe hem",
    ],
    isNew: false,
    createdAt: "2026-10-12",
    featured: true,
    published: true,
    gallery: makeRealGallery("obsidian-brocade-agbada", "Obsidian Brocade Agbada", "black jacquard brocade tonal damask", "champagne-gold embroidered neckline band and piping"),
  },
  {
    slug: "oxblood-velvet-agbada",
    name: "Oxblood Velvet Agbada",
    category: "Agbada",
    audience: "Men",
    occasion: ["Evening Reception", "Royal Ceremony", "Black-Tie Cultural"],
    fabric: ["Silk Velvet"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Deep oxblood silk velvet agbada with a liquid drape, paired with a matching kaftan top, tailored black trousers, and antique-gold hand embroidery.",
    features: [
      "Rich oxblood silk velvet robe with soft pile and depth of tone",
      "Matching oxblood kaftan top and tailored black trousers",
      "Antique-gold hand embroidery on neckline and cuffs",
    ],
    isNew: true,
    createdAt: "2026-10-10",
    featured: false,
    published: true,
    gallery: makeRealGallery("oxblood-velvet-agbada", "Oxblood Velvet Agbada", "deep oxblood silk velvet pile", "antique-gold hand embroidery on the neckline"),
  },
  {
    slug: "classic-senator-set",
    name: "Classic Senator Set",
    category: "Senator and Native Wear",
    audience: "Men",
    occasion: ["Executive", "Cocktail", "Friday Native"],
    fabric: ["Wool-Silk Blend"],
    startingPrice: "on-request",
    leadTime: "2–3 weeks (TODO(client))",
    description:
      "Clean-lined charcoal-black two-piece senator set in fine wool-silk blend, featuring a discreet front placket, straight trousers, and tonal neckline embroidery.",
    features: [
      "Charcoal-black fine wool-silk blend with crisp vertical drape",
      "Discreet concealed placket and clean side vents",
      "Tonal embroidery with a subtle champagne-gold thread accent",
    ],
    isNew: false,
    createdAt: "2026-10-08",
    featured: true,
    published: true,
    gallery: makeRealGallery("classic-senator-set", "Classic Senator Set", "charcoal-black fine wool-silk twill", "tonal neckline embroidery with champagne-gold thread accent"),
  },
  {
    slug: "aso-oke-iro-and-buba",
    name: "Aso-oke Iro and Buba",
    category: "Senator and Native Wear",
    audience: "Women",
    occasion: ["Traditional Wedding", "Engagement", "Cultural Celebration"],
    fabric: ["Hand-woven Aso-oke"],
    startingPrice: "on-request",
    leadTime: "3–5 weeks (TODO(client))",
    description:
      "Traditional women's iro and buba set in ivory-and-gold hand-woven aso-oke with woven champagne-gold metallic stripes and a matching gele headtie.",
    features: [
      "Fitted buba blouse with structured sleeves",
      "Ankle-length wrapped iro skirt in hand-woven ivory-and-gold aso-oke",
      "Matching woven gele headtie included",
    ],
    isNew: true,
    createdAt: "2026-10-06",
    featured: true,
    published: true,
    gallery: makeRealGallery("aso-oke-iro-and-buba", "Aso-oke Iro and Buba", "ivory-and-gold hand-woven aso-oke strips", "buba neckline and sleeve-edge gold hand finishing"),
  },
  {
    slug: "heritage-embroidered-kaftan",
    name: "Heritage Embroidered Kaftan",
    category: "Senator and Native Wear",
    audience: "Unisex",
    occasion: ["Reception", "Resort Evening", "Cultural Gathering"],
    fabric: ["Silk"],
    startingPrice: "on-request",
    leadTime: "3–4 weeks (TODO(client))",
    description:
      "Unisex long kaftan in champagne-beige fine silk with a relaxed straight silhouette, dense champagne-gold scrollwork trailing down the front panel, and tailored trousers.",
    features: [
      "Champagne-beige fine silk with natural sheen",
      "Dense champagne-gold hand embroidery trailing from the neckline",
      "Embroidered cuffs and matching tailored straight trousers",
    ],
    isNew: false,
    createdAt: "2026-10-04",
    featured: false,
    published: true,
    gallery: makeRealGallery("heritage-embroidered-kaftan", "Heritage Embroidered Kaftan", "champagne-beige fine silk weave", "dense champagne-gold neckline embroidery scrollwork"),
  },
  {
    slug: "midnight-three-piece-suit",
    name: "Midnight Three-Piece Suit",
    category: "Men's Suits",
    audience: "Men",
    occasion: ["Black Tie", "Executive", "Wedding Groom"],
    fabric: ["Fine Wool"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Bespoke midnight-black three-piece suit in fine wool featuring razor-sharp peak lapels, hand pick-stitching, a tailored waistcoat, and flat-front trousers.",
    features: [
      "Single-breasted two-button jacket with hand-finished peak lapels",
      "Matching tailored waistcoat and flat-front trousers",
      "Subtle gold-toned buttons and structured canvas construction",
    ],
    isNew: false,
    createdAt: "2026-10-02",
    featured: true,
    published: true,
    gallery: makeRealGallery("midnight-three-piece-suit", "Midnight Three-Piece Suit", "midnight-black fine wool twill", "hand pick-stitched peak lapel, button, and oxblood pocket square"),
  },
  {
    slug: "ivory-dinner-jacket-suit",
    name: "Ivory Dinner Jacket Suit",
    category: "Men's Suits",
    audience: "Men",
    occasion: ["Black Tie", "Wedding Groom", "Gala"],
    fabric: ["Silk-Wool"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Ivory textured silk-wool dinner jacket with silk-faced shawl lapels and covered buttons, paired with black tapered trousers with a satin side stripe.",
    features: [
      "Ivory textured silk-wool shawl-lapel dinner jacket",
      "Silk-faced lapels with covered buttons",
      "Black tapered formal trousers with satin side stripe",
    ],
    isNew: true,
    createdAt: "2026-09-29",
    featured: false,
    published: true,
    gallery: makeRealGallery("ivory-dinner-jacket-suit", "Ivory Dinner Jacket Suit", "ivory textured silk-wool weave", "silk-faced shawl lapel, covered button, and satin trouser stripe"),
  },
  {
    slug: "gold-lace-evening-gown",
    name: "Gold Lace Evening Gown",
    category: "Women's Dresses and Gowns",
    audience: "Women",
    occasion: ["Black Tie", "Evening Gala", "Wedding Reception"],
    fabric: ["French Lace", "Silk"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Floor-length evening gown in champagne-gold French lace over silk, featuring a sculpted sweetheart bodice, sheer lace sleeves, and a flared mermaid hem.",
    features: [
      "Champagne-gold corded French lace layered over pure silk",
      "Fitted sweetheart bodice with sheer long lace sleeves",
      "Hand-sewn neckline beadwork and sweeping mermaid skirt",
    ],
    isNew: false,
    createdAt: "2026-09-26",
    featured: true,
    published: true,
    gallery: makeRealGallery("gold-lace-evening-gown", "Gold Lace Evening Gown", "champagne-gold French lace over silk", "lace appliqué and hand-sewn neckline beadwork"),
  },
  {
    slug: "oxblood-velvet-gown",
    name: "Oxblood Velvet Gown",
    category: "Women's Dresses and Gowns",
    audience: "Women",
    occasion: ["Evening Gala", "Red Carpet", "Cocktail"],
    fabric: ["Silk Velvet"],
    startingPrice: "on-request",
    leadTime: "3–5 weeks (TODO(client))",
    description:
      "Sculpted off-the-shoulder evening gown in deep oxblood silk velvet with antique-gold beaded trim along the neckline and a fluid column skirt with sweep train.",
    features: [
      "Deep oxblood silk velvet with soft liquid drape",
      "Sculpted off-the-shoulder neckline with antique-gold beadwork",
      "Column silhouette with clean back seam and short sweep train",
    ],
    isNew: false,
    createdAt: "2026-09-23",
    featured: false,
    published: true,
    gallery: makeRealGallery("oxblood-velvet-gown", "Oxblood Velvet Gown", "deep oxblood silk velvet pile", "antique-gold beaded trim along the off-the-shoulder neckline"),
  },
  {
    slug: "champagne-silk-column-dress",
    name: "Champagne Silk Column Dress",
    category: "Women's Dresses and Gowns",
    audience: "Women",
    occasion: ["Cocktail", "Dinner", "Reception"],
    fabric: ["Silk Satin"],
    startingPrice: "on-request",
    leadTime: "3–4 weeks (TODO(client))",
    description:
      "Bias-cut champagne silk satin column dress with a sculpted asymmetric one-shoulder neckline and a delicate gold-thread embroidered band at the shoulder and waist.",
    features: [
      "Liquid champagne silk satin cut on the bias",
      "Asymmetric sculpted one-shoulder silhouette",
      "Fine gold-thread embroidery along shoulder and waist",
    ],
    isNew: true,
    createdAt: "2026-09-20",
    featured: false,
    published: true,
    gallery: makeRealGallery("champagne-silk-column-dress", "Champagne Silk Column Dress", "liquid champagne silk satin", "gold-thread embroidered band at the sculpted shoulder"),
  },
  {
    slug: "heritage-lace-bridal-gown",
    name: "Heritage Lace Bridal Gown",
    category: "Bridal Wear",
    audience: "Women",
    occasion: ["White Wedding", "Bridal Reception"],
    fabric: ["Silk", "French Lace"],
    startingPrice: "on-request",
    leadTime: "8–12 weeks (TODO(client))",
    description:
      "Ivory bridal gown in fine silk and sheer French lace, with a structured sweetheart bodice, covered back buttons, and champagne-gold hand embroidery flowing across the skirt.",
    features: [
      "Structured corset bodice with sheer French lace sleeves",
      "Champagne-gold hand embroidery with tiny gold beads",
      "Full ivory silk skirt with covered spine buttons and short train",
    ],
    isNew: true,
    createdAt: "2026-09-18",
    featured: false,
    published: true,
    gallery: makeRealGallery("heritage-lace-bridal-gown", "Heritage Lace Bridal Gown", "fine ivory silk beside sheer French lace", "champagne-gold embroidery and micro-beads on the bodice"),
  },
  {
    slug: "beaded-aso-oke-bridal-set",
    name: "Beaded Aso-oke Bridal Set",
    category: "Bridal Wear",
    audience: "Women",
    occasion: ["Traditional Wedding", "Engagement"],
    fabric: ["Hand-woven Aso-oke"],
    startingPrice: "on-request",
    leadTime: "6–8 weeks (TODO(client))",
    description:
      "Traditional bridal set in gold-and-ivory hand-woven aso-oke featuring a fitted beaded buba, wrapped iro, matching sash, and gele trimmed with hand-sewn coral beads.",
    features: [
      "Gold-and-ivory hand-woven aso-oke with metallic weft",
      "Hand-sewn coral-bead trim and champagne-gold embroidery",
      "Includes fitted buba, iro wrapper, waist sash, and matching gele",
    ],
    isNew: false,
    createdAt: "2026-09-15",
    featured: false,
    published: true,
    gallery: makeRealGallery("beaded-aso-oke-bridal-set", "Beaded Aso-oke Bridal Set", "gold-and-ivory hand-woven aso-oke", "hand-sewn coral-bead trim and champagne-gold embroidery"),
  },
  {
    slug: "tuxedo-kaftan-fusion",
    name: "Tuxedo Kaftan Fusion",
    category: "Occasion Wear",
    audience: "Men",
    occasion: ["Evening Reception", "Black-Tie Cultural", "Gala"],
    fabric: ["Silk Velvet", "Silk"],
    startingPrice: "on-request",
    leadTime: "4–6 weeks (TODO(client))",
    description:
      "Contemporary fusion ensemble pairing a black velvet shawl-collar jacket with champagne-gold embroidered lapels over a long black silk kaftan tunic and tailored trousers.",
    features: [
      "Black silk velvet jacket with gold-embroidered shawl lapel",
      "Long kaftan-length tunic in pure black silk",
      "Tailored black trousers for formal evening proportion",
    ],
    isNew: true,
    createdAt: "2026-09-12",
    featured: false,
    published: true,
    gallery: makeRealGallery("tuxedo-kaftan-fusion", "Tuxedo Kaftan Fusion", "black silk velvet beside pure black silk", "champagne-gold embroidered scrollwork on black velvet shawl lapel"),
  },
  {
    slug: "aso-ebi-wedding-guest-gown",
    name: "Aso-ebi Wedding Guest Gown",
    category: "Occasion Wear",
    audience: "Women",
    occasion: ["Aso-ebi", "Wedding Guest", "Milestone Celebration"],
    fabric: ["Silk", "French Lace"],
    startingPrice: "on-request",
    leadTime: "3–5 weeks (TODO(client))",
    description:
      "Bronze-gold silk wedding-guest gown with sheer corded lace panels, statement puffed sleeves, a structured A-line skirt, and a gold-embroidered waistband.",
    features: [
      "Bronze-gold silk paired with sheer corded lace panels",
      "Statement puffed sleeves and fitted bodice",
      "Hand-embroidered beaded waistband and floor-length A-line skirt",
    ],
    isNew: false,
    createdAt: "2026-09-10",
    featured: false,
    published: true,
    gallery: makeRealGallery("aso-ebi-wedding-guest-gown", "Aso-ebi Wedding Guest Gown", "bronze-gold silk beside sheer corded lace", "gold-embroidered and beaded waistband"),
  },
];

export function getDesigns(): Design[] {
  return DESIGNS.filter((d) => d.published);
}

export function getDesignBySlug(slug: string): Design | undefined {
  return DESIGNS.find((d) => d.published && d.slug === slug);
}

export function getFeaturedDesigns(limit = 6): Design[] {
  return getDesigns()
    .filter((d) => d.featured)
    .slice(0, limit);
}

export function getRelatedDesigns(design: Design, limit = 3): Design[] {
  const sameCategory = getDesigns().filter(
    (d) => d.slug !== design.slug && d.category === design.category,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const others = getDesigns().filter(
    (d) => d.slug !== design.slug && d.category !== design.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getDesignFilterOptions(): {
  categories: DesignCategory[];
  audiences: Audience[];
  occasions: string[];
  fabrics: string[];
} {
  const published = getDesigns();
  const categories = Array.from(new Set(published.map((d) => d.category)));
  const audiences = Array.from(new Set(published.map((d) => d.audience)));
  const occasions = Array.from(
    new Set(published.flatMap((d) => d.occasion)),
  ).sort();
  const fabrics = Array.from(
    new Set(published.flatMap((d) => d.fabric)),
  ).sort();

  return { categories, audiences, occasions, fabrics };
}
