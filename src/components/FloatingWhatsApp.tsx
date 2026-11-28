"use client";

import { MessageCircle } from "lucide-react";
import { useUiOverlay } from "@/components/UiOverlayContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const { isOverlayOpen } = useUiOverlay();

  if (isOverlayOpen) return null;

  const href = buildWhatsAppUrl({ intent: "general" });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Akwelora Couture on WhatsApp"
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-gold px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] shadow-[0_20px_60px_-30px_rgb(0_0_0_/_0.35)] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
