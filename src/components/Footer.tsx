"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { isClientPlaceholder, siteConfig } from "@/config/site";
import { DESIGN_CATEGORIES } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer({ yearNode }: { yearNode: React.ReactNode }) {
  const hasPhone = !isClientPlaceholder(siteConfig.phoneDisplay);
  const hasEmail = !isClientPlaceholder(siteConfig.email);
  const hasAddress = !isClientPlaceholder(siteConfig.address);
  const hasInstagram = !isClientPlaceholder(siteConfig.instagram);
  const hasFacebook = !isClientPlaceholder(siteConfig.facebook);
  const hasTiktok = !isClientPlaceholder(siteConfig.tiktok);
  const hasAnyContact = hasPhone || hasEmail || hasAddress;

  const whatsappHref = buildWhatsAppUrl({ intent: "consultation" });

  return (
    <footer
      data-band="dark"
      className="mt-auto w-full border-t border-band-border bg-band-bg text-band-ink"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(4rem,7vw,6rem)]">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Akwelora Couture — Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <Logo tone="light" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 max-w-[36ch] text-sm text-band-ink-muted">
              {siteConfig.tagline} Bespoke traditional African and contemporary
              Western tailoring in Lagos, Nigeria.
            </p>
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-band-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg transition-colors hover:bg-band-gold-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Start a Commission</span>
              </a>
            </div>
          </div>

          {/* Link groups */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
                Collections
              </h2>
              <ul className="mt-4 space-y-1">
                {DESIGN_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/collections?category=${encodeURIComponent(category)}`}
                      className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
                Atelier
              </h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    href="/bespoke-process"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Bespoke Process
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bespoke-process#pricing"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Pricing Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Journal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
                Client Care
              </h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    href="/book-a-fitting"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Book a Fitting
                  </Link>
                </li>
                <li>
                  <Link
                    href="/size-guide"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    Size &amp; Measurement Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="inline-flex min-h-[44px] items-center text-sm text-band-ink-muted transition-colors hover:text-band-gold"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-band-gold-ink">
              Lagos Studio
            </h2>
            {hasAnyContact ? (
              <div className="mt-4 space-y-2 text-sm text-band-ink-muted">
                {hasAddress && <p>{siteConfig.address}</p>}
                {hasPhone && (
                  <p>
                    <a
                      href={`tel:${siteConfig.phoneTel}`}
                      className="inline-flex min-h-[44px] items-center hover:text-band-gold"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </p>
                )}
                {hasEmail && (
                  <p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex min-h-[44px] items-center hover:text-band-gold"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-4 text-sm text-band-ink-muted">
                Lagos atelier address and direct telephone details coming soon.
                Consultations are open via WhatsApp.
              </p>
            )}

            {(hasInstagram || hasFacebook || hasTiktok) && (
              <div className="mt-5 flex flex-wrap gap-3">
                {hasInstagram && (
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-band-border px-3 text-xs uppercase tracking-[0.14em] text-band-ink-muted hover:border-band-gold hover:text-band-gold"
                  >
                    Instagram
                  </a>
                )}
                {hasFacebook && (
                  <a
                    href={siteConfig.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-band-border px-3 text-xs uppercase tracking-[0.14em] text-band-ink-muted hover:border-band-gold hover:text-band-gold"
                  >
                    Facebook
                  </a>
                )}
                {hasTiktok && (
                  <a
                    href={siteConfig.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-band-border px-3 text-xs uppercase tracking-[0.14em] text-band-ink-muted hover:border-band-gold hover:text-band-gold"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Newsletter signup (deferred, zero collection) */}
        <NewsletterSignup />

        {/* Legal bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-band-border pt-8 text-xs text-band-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {yearNode} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[44px] items-center hover:text-band-gold"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center hover:text-band-gold"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookie-policy"
              className="inline-flex min-h-[44px] items-center hover:text-band-gold"
            >
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("akwelora:open-consent"));
              }}
              className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-band-gold"
            >
              Manage cookie preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
