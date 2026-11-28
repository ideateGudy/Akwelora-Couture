"use client";

export function ManageCookiesButton() {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("akwelora:open-consent"));
      }}
      className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-surface-muted"
    >
      Manage cookie preferences
    </button>
  );
}
