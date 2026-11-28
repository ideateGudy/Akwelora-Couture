"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqGroup, FaqItem } from "@/types";

const GROUP_ORDER: FaqGroup[] = [
  "Ordering and process",
  "Fabrics and care",
  "Fittings and measurements",
  "Pricing and payment",
  "Delivery and international orders",
  "Privacy",
];

function cleanAnswer(raw: string): string {
  return raw.replace(/\s*\(TODO\(client\):[^)]*\)/g, "");
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [items[0]?.id ?? ""]: true,
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-12">
      {GROUP_ORDER.map((group) => {
        const groupItems = items.filter((item) => item.group === group);
        if (groupItems.length === 0) return null;

        return (
          <section key={group} aria-labelledby={`faq-group-${group}`}>
            <h2
              id={`faq-group-${group}`}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink"
            >
              {group}
            </h2>

            <div className="mt-4 divide-y divide-border border-y border-border">
              {groupItems.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                const btnId = `faq-btn-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-display text-lg font-normal text-ink transition-colors hover:text-gold-ink"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-gold-ink transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      hidden={!isOpen}
                      className="pb-5 text-sm leading-[1.7] text-ink-muted"
                    >
                      {cleanAnswer(item.answer)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
