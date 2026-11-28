import type { Metadata } from "next";
import Link from "next/link";
import { isClientPlaceholder, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for browsing Akwelora Couture and enquiring about bespoke commissions.",
};

const LAST_UPDATED = "28/11/2026";

export default function TermsPage() {
  const legalEntity = isClientPlaceholder(siteConfig.legalEntity)
    ? "Akwelora Couture"
    : siteConfig.legalEntity;

  return (
    <article className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          Legal &middot; Last Updated {LAST_UPDATED}
        </p>
        <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-ink-muted">
          Plain-English terms governing use of this website. Specific commission
          agreements are confirmed directly with {legalEntity} prior to order
          commencement.
        </p>

        <div className="mt-10 space-y-8 text-base leading-[1.7] text-ink-muted">
          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              1. Catalogue &amp; Bespoke Commissions
            </h2>
            <p className="mt-2">
              Designs presented on this website are bespoke commissions crafted
              to order. Natural variations in hand-woven aso-oke, lace
              placement, and hand embroidery are part of authentic couture work.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              2. Pricing &amp; Quotes
            </h2>
            <p className="mt-2">
              All items marked &ldquo;Price on Request&rdquo; are quoted
              individually in Nigerian Naira (₦) following consultation, based
              on fabric grade, embroidery density, and timeline. Deposit and
              balance terms are confirmed in writing before cutting begins.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              3. Fittings &amp; Lead Times
            </h2>
            <p className="mt-2">
              Estimated lead times are indicative and confirmed upon deposit.
              Timely attendance at scheduled fittings helps preserve your
              delivery date.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              4. Intellectual Property
            </h2>
            <p className="mt-2">
              All brand marks, photography, editorial copy, and garment designs
              remain the intellectual property of {legalEntity}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              5. Governing Law
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of the Federal Republic of
              Nigeria. See also our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
