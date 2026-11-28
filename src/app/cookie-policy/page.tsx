import type { Metadata } from "next";
import { ManageCookiesButton } from "@/components/ManageCookiesButton";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Akwelora Couture uses essential browser storage and respects your cookie preferences.",
};

const LAST_UPDATED = "28/11/2026";

export default function CookiePolicyPage() {
  return (
    <article className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          Legal &middot; Last Updated {LAST_UPDATED}
        </p>
        <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
          Cookie Policy
        </h1>

        <div className="mt-10 space-y-8 text-base leading-[1.7] text-ink-muted">
          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              1. Essential Storage Only by Default
            </h2>
            <p className="mt-2">
              By default, this website uses only essential browser storage
              (`localStorage`) to remember your light/dark theme choice
              (`akwelora-theme`) and your cookie preference (`akwelora-consent`).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              2. Non-Essential Analytics &amp; Embeds
            </h2>
            <p className="mt-2">
              No analytics, advertising pixels, or third-party map embeds are
              loaded before you explicitly choose &ldquo;Accept all&rdquo;. You
              may reject non-essential cookies with equal ease or update your
              choice at any time.
            </p>
          </section>

          <div className="pt-2">
            <ManageCookiesButton />
          </div>
        </div>
      </div>
    </article>
  );
}
