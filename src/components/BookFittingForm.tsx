"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { DESIGN_CATEGORIES, type Design } from "@/types";

export function BookFittingForm({
  designs,
}: {
  designs: Pick<Design, "slug" | "name" | "category">[];
}) {
  const [outfitType, setOutfitType] = useState("");
  const [occasion, setOccasion] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [preferredDayTime, setPreferredDayTime] = useState("");
  const [selectedDesign, setSelectedDesign] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!outfitType.trim()) {
      setError("Please select an outfit type before continuing to WhatsApp.");
      return;
    }
    setError("");

    const url = buildWhatsAppUrl({
      intent: "book-fitting",
      extra: {
        outfitType,
        occasion: occasion.trim() || undefined,
        eventDate: eventDate.trim() || undefined,
        preferredDayTime: preferredDayTime.trim() || undefined,
        designName: selectedDesign || undefined,
        note: note.trim() || undefined,
      },
    });

    setPreparedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[2px] border border-border bg-surface-elevated p-6 sm:p-8"
    >
      {/* Privacy-by-design notice */}
      <div className="flex items-start gap-3 rounded-[2px] border border-border bg-surface-muted/60 p-4">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink"
          aria-hidden="true"
        />
        <p className="text-xs leading-[1.6] text-ink-muted">
          Nothing you type here is stored or sent to our servers. It only
          prepares a WhatsApp message that you send yourself. Please do not
          enter measurements, ID numbers, or payment details.{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
          >
            Privacy Policy
          </Link>
        </p>
      </div>

      {/* Outfit type (required) */}
      <div>
        <label
          htmlFor="fitting-outfit-type"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Outfit Type <span aria-hidden="true">*</span>
        </label>
        <select
          id="fitting-outfit-type"
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "fitting-outfit-error" : undefined}
          value={outfitType}
          onChange={(e) => {
            setOutfitType(e.target.value);
            if (error) setError("");
          }}
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface px-3 text-sm text-ink"
        >
          <option value="">Select an outfit category</option>
          {DESIGN_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
          <option value="Custom / Multiple Outfits">
            Custom / Multiple Outfits
          </option>
        </select>
        {error && (
          <p
            id="fitting-outfit-error"
            role="alert"
            className="mt-2 text-xs font-medium text-oxblood dark:text-band-gold"
          >
            {error}
          </p>
        )}
      </div>

      {/* Selected Design (optional) */}
      <div>
        <label
          htmlFor="fitting-design"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Reference Design (Optional)
        </label>
        <select
          id="fitting-design"
          value={selectedDesign}
          onChange={(e) => setSelectedDesign(e.target.value)}
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface px-3 text-sm text-ink"
        >
          <option value="">No specific design — open consultation</option>
          {designs.map((d) => (
            <option key={d.slug} value={d.name}>
              {d.name} ({d.category})
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Occasion */}
        <div>
          <label
            htmlFor="fitting-occasion"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
          >
            Occasion (Optional)
          </label>
          <input
            id="fitting-occasion"
            type="text"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            placeholder="e.g. Traditional Wedding, Gala"
            className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted"
          />
        </div>

        {/* Event Date */}
        <div>
          <label
            htmlFor="fitting-event-date"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
          >
            Event Date (Optional)
          </label>
          <input
            id="fitting-event-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface px-3 text-sm text-ink"
          />
        </div>
      </div>

      {/* Preferred Day & Time */}
      <div>
        <label
          htmlFor="fitting-day-time"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Preferred Fitting Day &amp; Time (Optional)
        </label>
        <input
          id="fitting-day-time"
          type="text"
          value={preferredDayTime}
          onChange={(e) => setPreferredDayTime(e.target.value)}
          placeholder="e.g. Saturday afternoon around 2:00 PM"
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted"
        />
      </div>

      {/* Short Note */}
      <div>
        <label
          htmlFor="fitting-note"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Short Note (Optional)
        </label>
        <textarea
          id="fitting-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Preferred fabric mood, colours, or questions for our tailor..."
          className="mt-2 w-full rounded-[2px] border border-border bg-surface p-3 text-sm text-ink placeholder:text-ink-muted"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Continue on WhatsApp</span>
      </button>

      {preparedUrl && (
        <div
          aria-live="polite"
          className="rounded-[2px] border border-gold/50 bg-surface-muted/50 p-4 text-xs text-ink-muted"
        >
          <p className="font-semibold text-ink">
            Your WhatsApp message is ready.
          </p>
          <p className="mt-1">
            If WhatsApp did not open automatically,{" "}
            <a
              href={preparedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
            >
              open your pre-filled message here
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
