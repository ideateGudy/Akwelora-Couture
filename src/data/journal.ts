/*
 * TODO(client): Review and edit journal articles, publication dates, and editorial copy.
 * Slugs match docs/IMAGE-PROMPTS.md exactly.
 */
import type { JournalPost } from "@/types";

const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "the-craft-of-aso-oke",
    title: "The Craft of Hand-Woven Aso-oke",
    category: "Craft",
    excerpt:
      "Why strip-woven aso-oke remains the architectural backbone of ceremonial Nigerian menswear and bridal attire.",
    publishedAt: "2026-10-12",
    author: "Akwelora Couture",
    coverImage: {
      src: "/images/journal/the-craft-of-aso-oke/cover-1.webp",
      alt: "Hand-woven aso-oke strips in ivory, gold, and black laid on a dark atelier table",
      width: 1344,
      height: 756,
    },
    inlineImage: {
      src: "/images/journal/the-craft-of-aso-oke/inline-1.webp",
      alt: "Close-up of hand-woven aso-oke with golden weft threads",
      width: 864,
      height: 1152,
    },
    pullQuote:
      "True luxury in aso-oke lies in the tension of the loom: firm enough to sculpt an agbada shoulder, supple enough to move with the wearer.",
    body: [
      "Every strip of hand-woven aso-oke carries rhythm in its weft. Before a single pattern piece is chalked on our cutting table in Lagos, we examine the weight, metallic thread density, and drape of the cloth.",
      "For ceremonial commissions, tighter cotton-and-silk weaves hold wide agbada sleeves in clean vertical folds without collapsing. For bridal sets, softer metallic-threaded strips allow the iro to wrap smoothly at the waist while retaining crisp geometry in the gele.",
      "By pairing heritage loom work with contemporary pattern engineering and hand-finished silk linings, traditional cloth meets international couture longevity.",
    ],
  },
  {
    slug: "choosing-fabric-for-your-agbada",
    title: "Choosing the Right Fabric for Your Agbada",
    category: "Style Notes",
    excerpt:
      "Comparing hand-woven aso-oke, tonal jacquard brocade, and silk velvet for climate, movement, and occasion.",
    publishedAt: "2026-10-03",
    author: "Akwelora Couture",
    coverImage: {
      src: "/images/journal/choosing-fabric-for-your-agbada/cover-1.webp",
      alt: "Ivory aso-oke, black jacquard brocade, and oxblood velvet draped side by side",
      width: 1344,
      height: 756,
    },
    inlineImage: {
      src: "/images/journal/choosing-fabric-for-your-agbada/inline-1.webp",
      alt: "Texture contrast between oxblood silk velvet and black jacquard brocade",
      width: 864,
      height: 1152,
    },
    pullQuote:
      "The right cloth balances ceremony with breathability—allowing you to command a room from afternoon vows to midnight reception.",
    body: [
      "Selecting the fabric for a bespoke agbada begins with two questions: the time of day and the formality of the setting. Daytime outdoor ceremonies in Lagos call for breathable weaves or lighter jacquards that catch natural light without retaining heat.",
      "Hand-woven aso-oke offers unmistakable ceremonial presence and crisp volume. Tonal black jacquard brocade shifts quietly under evening lighting, letting champagne-gold neckline embroidery take focus. Silk velvet brings liquid movement and deep colour saturation for black-tie cultural receptions.",
      "During your consultation, we guide you through physical swatches so you can feel the weight and inspect the embroidery contrast before measurements begin.",
    ],
  },
  {
    slug: "bridal-lace-and-gold-thread",
    title: "Bridal Lace and Champagne-Gold Thread",
    category: "Craft",
    excerpt:
      "Inside the slow hand-embroidery process that bridges French corded lace with heirloom Nigerian bridal sensibility.",
    publishedAt: "2026-09-22",
    author: "Akwelora Couture",
    coverImage: {
      src: "/images/journal/bridal-lace-and-gold-thread/cover-1.webp",
      alt: "Ivory French lace spread across dark silk with a spool of champagne-gold thread",
      width: 1344,
      height: 756,
    },
    inlineImage: {
      src: "/images/journal/bridal-lace-and-gold-thread/inline-1.webp",
      alt: "Macro view of French lace traced with hand-stitched champagne-gold embroidery",
      width: 864,
      height: 1152,
    },
    pullQuote:
      "Embroidery should follow the architecture of the bodice rather than compete with it.",
    body: [
      "When we design a bridal gown, the lace is never treated as flat yardage. Individual floral motifs are cut, placed by hand across the bodice and sleeves, and secured before metallic gold thread and micro-beads are stitched along the contours.",
      "This layered placement ensures the neckline frames the collarbone naturally and the skirt flows seamlessly into its train without abrupt seam lines.",
      "Each bridal commission includes structured internal boning and breathable silk lining tailored to your exact posture across two dedicated fittings.",
    ],
  },
  {
    slug: "dressing-for-a-lagos-wedding",
    title: "Dressing for a Lagos Wedding Weekend",
    category: "Lookbook",
    excerpt:
      "Coordinating traditional engagement attire, aso-ebi statements, and black-tie reception silhouettes with quiet authority.",
    publishedAt: "2026-09-10",
    author: "Akwelora Couture",
    coverImage: {
      src: "/images/journal/dressing-for-a-lagos-wedding/cover-1.webp",
      alt: "Bronze-gold silk gown and black velvet tuxedo jacket side by side in the atelier",
      width: 1344,
      height: 756,
    },
    inlineImage: {
      src: "/images/journal/dressing-for-a-lagos-wedding/inline-1.webp",
      alt: "Gold clutch, coral-bead strand, and black leather loafers arranged on dark wood",
      width: 864,
      height: 1152,
    },
    pullQuote:
      "Presence needs no excess—precision of cut and richness of texture always speak loudest.",
    body: [
      "A Lagos wedding weekend often spans a traditional engagement, a formal ceremony, and an evening reception—each with its own visual cadence.",
      "For guests and wedding parties, harmony comes from texture and proportion: pairing structured corded lace or bronze-gold silk with restrained accessories, or choosing a shawl-collar tuxedo kaftan fusion that bridges heritage and black tie.",
      "Planning six to eight weeks ahead allows time for fabric sourcing, pattern drafting, and calm fittings without last-minute compromise.",
    ],
  },
];

export function getJournalPosts(): JournalPost[] {
  return JOURNAL_POSTS;
}

export function getJournalPostBySlug(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((p) => p.slug === slug);
}
