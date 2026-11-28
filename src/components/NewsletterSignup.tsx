"use client";

import { useState } from "react";
import Link from "next/link";

/*
 * TODO(client): Connect to a privacy-compliant email provider (with double opt-in)
 * when ready. Until then, no email is stored or transmitted.
 */
export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [consented, setConsented] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "coming-soon">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!consented) {
      setStatus("error");
      setErrorMsg("Please confirm consent to receive editorial updates.");
      return;
    }

    setErrorMsg("");
    setEmail("");
    setConsented(false);
    setStatus("coming-soon");
  };

  return (
    <div className="mt-12 border-t border-band-border pt-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
            Private Dispatches
          </p>
          <h2 className="mt-2 font-display text-xl font-normal text-band-ink">
            Seasonal Lookbooks &amp; Trunk Shows
          </h2>
          <p className="mt-2 text-sm text-band-ink-muted">
            Occasional notes on new fabric arrivals and Lagos trunk-show dates.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-3 lg:col-span-7"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@example.com"
                className="min-h-[48px] w-full rounded-[2px] border border-band-border bg-band-elevated px-4 text-sm text-band-ink placeholder:text-band-ink-muted"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-[2px] bg-band-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg transition-colors hover:bg-band-gold-ink"
            >
              Join List
            </button>
          </div>

          <div className="flex items-start gap-3">
            <input
              id="footer-newsletter-consent"
              type="checkbox"
              checked={consented}
              onChange={(e) => {
                setConsented(e.target.checked);
                if (status !== "idle") setStatus("idle");
              }}
              className="mt-1 h-4 w-4 shrink-0 accent-[#D9BC7C]"
            />
            <label
              htmlFor="footer-newsletter-consent"
              className="text-xs leading-[1.6] text-band-ink-muted"
            >
              I consent to receiving occasional Akwelora Couture updates in
              accordance with the{" "}
              <Link
                href="/privacy-policy"
                className="text-band-gold-ink underline underline-offset-4 hover:text-band-gold"
              >
                Privacy Policy
              </Link>
              .
            </label>
          </div>

          <div aria-live="polite" className="min-h-[20px] text-xs">
            {status === "error" && (
              <p className="text-band-gold-ink">{errorMsg}</p>
            )}
            {status === "coming-soon" && (
              <p className="font-medium text-band-gold">
                Newsletter coming soon. No email address was stored or sent.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
