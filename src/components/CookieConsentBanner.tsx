"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { getConsentState, saveConsentState } from "@/lib/consent";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("akwelora:consent-changed", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("akwelora:consent-changed", callback);
  };
}

function getHasSavedConsentSnapshot() {
  return getConsentState() !== null;
}

function getHasSavedConsentServerSnapshot() {
  return true;
}

export function CookieConsentBanner() {
  const hasSavedConsent = useSyncExternalStore(
    subscribeConsent,
    getHasSavedConsentSnapshot,
    getHasSavedConsentServerSnapshot,
  );
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setForceOpen(true);
    window.addEventListener("akwelora:open-consent", onOpen);
    return () => window.removeEventListener("akwelora:open-consent", onOpen);
  }, []);

  const visible = !hasSavedConsent || forceOpen;
  if (!visible) return null;

  const choose = (analytics: boolean) => {
    saveConsentState(analytics);
    setForceOpen(false);
    window.dispatchEvent(new CustomEvent("akwelora:consent-changed"));
  };

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 right-4 z-40 max-w-lg rounded-[2px] border border-border bg-surface-elevated p-5 text-ink shadow-[0_20px_60px_-30px_rgb(0_0_0_/_0.45)] sm:left-6 sm:right-auto"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
        Privacy &amp; Cookies
      </p>
      <p className="mt-2 text-xs leading-[1.65] text-ink-muted">
        We use only essential browser storage for theme and preference memory.
        No analytics or third-party trackers load unless you accept. Read our{" "}
        <Link
          href="/cookie-policy"
          className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
        >
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {/* Equal visual weight for Accept and Reject non-essential */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => choose(false)}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-gold bg-transparent px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface-muted"
        >
          Reject non-essential
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-gold bg-transparent px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface-muted"
        >
          Accept all
        </button>
      </div>
    </aside>
  );
}
