import { isClientPlaceholder, siteConfig } from "@/config/site";
import type { Design } from "@/types";

export type WhatsAppIntent =
  | "consultation"
  | "custom-order"
  | "design-enquiry"
  | "book-fitting"
  | "general";

export interface WhatsAppExtra {
  occasion?: string;
  eventDate?: string;
  outfitType?: string;
  preferredDayTime?: string;
  designName?: string;
  note?: string;
}

export interface BuildWhatsAppUrlInput {
  intent: WhatsAppIntent;
  design?: Pick<Design, "name" | "category">;
  extra?: WhatsAppExtra;
}

function buildMessage({ intent, design, extra }: BuildWhatsAppUrlInput): string {
  const lines: string[] = [];

  switch (intent) {
    case "design-enquiry":
      lines.push(
        design
          ? `Hello Akwelora Couture, I'd like to enquire about the ${design.name} (${design.category}).`
          : "Hello Akwelora Couture, I'd like to enquire about one of your designs.",
      );
      break;
    case "custom-order":
      lines.push(
        design
          ? `Hello Akwelora Couture, I'd like to request a custom version of the ${design.name} (${design.category}).`
          : "Hello Akwelora Couture, I'd like to discuss a custom bespoke commission.",
      );
      break;
    case "book-fitting":
      lines.push("Hello Akwelora Couture, I'd like to book a fitting at your Lagos atelier.");
      break;
    case "consultation":
      lines.push("Hello Akwelora Couture, I'd like to book a bespoke consultation.");
      break;
    case "general":
    default:
      lines.push("Hello Akwelora Couture, I'd like to speak with your atelier.");
      break;
  }

  if (extra?.designName && !design) {
    lines.push(`Design of interest: ${extra.designName}`);
  }
  if (extra?.outfitType) {
    lines.push(`Outfit type: ${extra.outfitType}`);
  }
  if (extra?.occasion) {
    lines.push(`Occasion: ${extra.occasion}`);
  }
  if (extra?.eventDate) {
    lines.push(`Event date: ${extra.eventDate}`);
  }
  if (extra?.preferredDayTime) {
    lines.push(`Preferred day/time: ${extra.preferredDayTime}`);
  }
  if (extra?.note) {
    lines.push(`Notes: ${extra.note}`);
  }

  return lines.join("\n");
}

let warnedMissingWhatsapp = false;

export function buildWhatsAppUrl(input: BuildWhatsAppUrlInput): string {
  const message = buildMessage(input);
  const encoded = encodeURIComponent(message);

  if (isClientPlaceholder(siteConfig.whatsapp)) {
    if (process.env.NODE_ENV === "development" && !warnedMissingWhatsapp) {
      warnedMissingWhatsapp = true;
      console.warn(
        "[Akwelora Couture] WhatsApp number is TODO(client) in src/config/site.ts. Using generic wa.me/?text= link.",
      );
    }
    return `https://wa.me/?text=${encoded}`;
  }

  const cleanNumber = siteConfig.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
