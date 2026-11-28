import type { Metadata } from "next";
import Link from "next/link";
import { isClientPlaceholder, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Akwelora Couture handles privacy, NDPA 2023 rights, WhatsApp enquiries, and zero-storage design.",
};

const LAST_UPDATED = "28/11/2026";

export default function PrivacyPolicyPage() {
  const legalEntity = isClientPlaceholder(siteConfig.legalEntity)
    ? "Akwelora Couture (full legal entity details to be confirmed)"
    : siteConfig.legalEntity;
  const registeredAddress = isClientPlaceholder(siteConfig.registeredAddress)
    ? "Lagos, Nigeria (registered street address to be confirmed)"
    : siteConfig.registeredAddress;
  const privacyEmail = isClientPlaceholder(siteConfig.privacyEmail)
    ? "To be confirmed — enquiries currently via WhatsApp"
    : siteConfig.privacyEmail;

  return (
    <article className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          Legal &middot; Last Updated {LAST_UPDATED}
        </p>
        <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-ink-muted">
          Drafted in plain English for transparency. This summary is not formal
          legal advice.
        </p>

        <div className="mt-10 space-y-8 text-base leading-[1.7] text-ink-muted">
          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              1. Who We Are
            </h2>
            <p className="mt-2">
              This website is operated by {legalEntity}, {registeredAddress}.
              Privacy contact: {privacyEmail}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              2. Zero Personal Data Collected by This Website
            </h2>
            <p className="mt-2">
              This website is designed on privacy-by-design principles. We do{" "}
              <strong className="font-semibold text-ink">not</strong> collect,
              store, or transmit your body measurements, names, phone numbers,
              or payment details on our servers. Fonts are self-hosted, and no
              analytics or third-party tracking scripts load without your
              explicit consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              3. WhatsApp Enquiries
            </h2>
            <p className="mt-2">
              When you choose to message us or use our fitting-request builder,
              the website prepares a pre-filled message that opens in your own
              WhatsApp application. WhatsApp is a third-party service operated
              by Meta Platforms, Inc. and is governed by WhatsApp&rsquo;s own
              privacy policy and terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              4. Lawful Basis &amp; Retention
            </h2>
            <p className="mt-2">
              When you voluntarily contact our atelier via WhatsApp to discuss a
              bespoke commission, we process the information you share on the
              lawful basis of taking steps at your request prior to entering a
              contract, or your explicit consent. Retention periods for client
              fitting records are maintained offline by the atelier and will be
              confirmed directly with you.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              5. Your Rights Under the Nigeria Data Protection Act (NDPA 2023)
            </h2>
            <p className="mt-2">
              Under the Nigeria Data Protection Act 2023, you have the right to
              request access to, rectification of, or erasure of your personal
              data, to object to or restrict processing, and to withdraw consent
              at any time. You also have the right to lodge a complaint with the{" "}
              <strong className="font-semibold text-ink">
                Nigeria Data Protection Commission (NDPC)
              </strong>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              6. Visitors in the UK &amp; EU (GDPR) and International Transfers
            </h2>
            <p className="mt-2">
              If you visit from the United Kingdom or the European Economic
              Area, you have equivalent rights under the UK GDPR / EU GDPR.
              Because enquiries take place via WhatsApp with our Lagos atelier,
              your messages are transferred internationally to Nigeria when you
              choose to send them.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              7. Children&rsquo;s Data
            </h2>
            <p className="mt-2">
              Our website and bespoke commissioning services are intended for
              adults. We do not knowingly collect personal data from children
              under 18.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-normal text-ink">
              8. Related Policies
            </h2>
            <p className="mt-2">
              Please also read our{" "}
              <Link
                href="/cookie-policy"
                className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
              >
                Cookie Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="font-semibold text-gold-ink underline underline-offset-4 hover:text-ink"
              >
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
