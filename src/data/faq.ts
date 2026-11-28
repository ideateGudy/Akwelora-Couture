/*
 * TODO(client): Review and replace generic answers with confirmed atelier
 * deposit terms, production timelines, and international shipping policies.
 */
import type { FaqItem } from "@/types";

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "order-how",
    group: "Ordering and process",
    question: "How do I start a bespoke commission with Akwelora Couture?",
    answer:
      "Every commission begins with a private consultation via WhatsApp or at our Lagos atelier. We discuss your occasion, preferred silhouettes, fabrics, and timeline before scheduling measurements.",
  },
  {
    id: "order-leadtime",
    group: "Ordering and process",
    question: "How far in advance should I book my outfit?",
    answer:
      "Typical production timelines range from 3–6 weeks for senator sets, gowns, and agbadas, and 8–12 weeks for bridal commissions (TODO(client): confirm exact lead times). Express timelines may be discussed during consultation.",
  },
  {
    id: "fabric-sourcing",
    group: "Fabrics and care",
    question: "Do you provide fabrics, or can I bring my own aso-ebi or cloth?",
    answer:
      "We curate hand-woven aso-oke, jacquard brocade, French lace, silk, and velvet in-house. Clients may also bring event-specific aso-ebi fabrics for inspection during consultation (TODO(client): confirm client-fabric policy).",
  },
  {
    id: "fabric-care",
    group: "Fabrics and care",
    question: "How should embroidered or velvet garments be cared for?",
    answer:
      "All hand-embroidered, beaded, silk, and velvet pieces require specialist dry cleaning only and breathable garment-bag storage away from direct humidity.",
  },
  {
    id: "fitting-how-many",
    group: "Fittings and measurements",
    question: "How many fittings are included in a bespoke commission?",
    answer:
      "Most commissions include an initial measurement session, a basted first fitting to refine posture and drape, and a final fitting upon completion.",
  },
  {
    id: "fitting-remote",
    group: "Fittings and measurements",
    question: "Can I commission an outfit if I live outside Lagos or abroad?",
    answer:
      "Yes. Diaspora and out-of-state clients can consult via WhatsApp, follow our guided measurement process with a local tailor, and arrange scheduled fittings or final dispatch (TODO(client): confirm remote fitting workflow).",
  },
  {
    id: "pricing-how",
    group: "Pricing and payment",
    question: "Why are most designs listed as 'Price on Request'?",
    answer:
      "Bespoke pricing depends on your chosen fabric grade, embroidery density, construction complexity, and timeline. We provide a clear, itemised quote after your initial consultation.",
  },
  {
    id: "pricing-deposit",
    group: "Pricing and payment",
    question: "What payment structure do you use for custom orders?",
    answer:
      "Commissions require an initial deposit to reserve atelier capacity and source materials, with the balance settled prior to final collection or dispatch (TODO(client): confirm deposit percentage and payment methods).",
  },
  {
    id: "delivery-intl",
    group: "Delivery and international orders",
    question: "Do you deliver within Nigeria and internationally?",
    answer:
      "Yes, finished garments can be collected at our Lagos atelier or dispatched via insured courier within Nigeria, the UK, Europe, and North America (TODO(client): confirm courier partners and shipping terms).",
  },
  {
    id: "privacy-data",
    group: "Privacy",
    question: "Does this website store my measurements or personal details?",
    answer:
      "No. This website does not store measurements, contact details, or form submissions. Our booking form prepares a WhatsApp message that you review and send yourself.",
  },
];

export function getFaqItems(): FaqItem[] {
  return FAQ_ITEMS;
}
