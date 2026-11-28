import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { isClientPlaceholder, siteConfig } from "@/config/site";
import { formatNigeriaPhoneTel } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Akwelora Couture in Lagos via WhatsApp, private fitting appointment, or direct studio enquiry.",
};

export default function ContactPage() {
  const hasPhone = !isClientPlaceholder(siteConfig.phoneDisplay);
  const hasEmail = !isClientPlaceholder(siteConfig.email);
  const hasAddress = !isClientPlaceholder(siteConfig.address);
  const hasHours = !isClientPlaceholder(siteConfig.openingHours);
  const hasInstagram = !isClientPlaceholder(siteConfig.instagram);
  const hasFacebook = !isClientPlaceholder(siteConfig.facebook);
  const hasTiktok = !isClientPlaceholder(siteConfig.tiktok);

  const whatsappHref = buildWhatsAppUrl({ intent: "general" });
  const hasMapEmbed = !isClientPlaceholder(siteConfig.mapEmbed);
  const mapQuery = encodeURIComponent(
    hasAddress ? siteConfig.address : "Victoria Island, Lagos, Nigeria",
  );
  const mapEmbedSrc = hasMapEmbed
    ? siteConfig.mapEmbed
    : `https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const mapExternalHref = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      {/* Header */}
      <div className="border-b border-border pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          Lagos Atelier &middot; Private Enquiries
        </p>
        <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
          Contact Us
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-[1.65] text-ink-muted">
          Speak directly with our client team on WhatsApp to discuss a bespoke
          commission, fabric selection, or private fitting in Lagos.
        </p>
      </div>

      {/* Main grid */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Channels + Enquiry Guide */}
        <div className="space-y-8 lg:col-span-6">
          {/* Primary WhatsApp Card */}
          <div className="rounded-[2px] border border-gold/60 bg-surface-elevated p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">
              Primary Channel
            </p>
            <h2 className="mt-2 font-display text-xl font-normal text-ink">
              WhatsApp Atelier Desk
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-ink-muted">
              Fastest response for design availability, custom quotes, fabric
              swatches, and fitting appointments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] transition-colors hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
              <Link
                href="/book-a-fitting"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-surface-muted"
              >
                Book a Fitting
              </Link>
            </div>
          </div>

          {/* Direct channels */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2px] border border-border bg-surface-elevated p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Telephone</span>
              </div>
              {hasPhone ? (
                <a
                  href={`tel:${formatNigeriaPhoneTel(siteConfig.phoneTel)}`}
                  className="mt-3 inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-gold-ink"
                >
                  {siteConfig.phoneDisplay}
                </a>
              ) : (
                <p className="mt-3 text-sm text-ink-muted">
                  Direct telephone coming soon.
                </p>
              )}
            </div>

            <div className="rounded-[2px] border border-border bg-surface-elevated p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </div>
              {hasEmail ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-3 inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-gold-ink"
                >
                  {siteConfig.email}
                </a>
              ) : (
                <p className="mt-3 text-sm text-ink-muted">
                  Studio email coming soon.
                </p>
              )}
            </div>
          </div>

          {/* Social channels (shown only when real URLs are provided) */}
          {(hasInstagram || hasFacebook || hasTiktok) && (
            <div className="rounded-[2px] border border-border bg-surface-elevated p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">
                Social Channels
              </h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {hasInstagram && (
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold"
                  >
                    Instagram DM
                  </a>
                )}
                {hasFacebook && (
                  <a
                    href={siteConfig.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold"
                  >
                    Facebook
                  </a>
                )}
                {hasTiktok && (
                  <a
                    href={siteConfig.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold"
                  >
                    TikTok
                  </a>
                )}
              </div>
            </div>
          )}

          {/* What to include in your enquiry */}
          <div className="rounded-[2px] border border-border bg-surface-muted/50 p-6">
            <h2 className="font-display text-lg font-normal text-ink">
              What to Include in Your Enquiry
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              <li>
                <strong className="font-semibold text-ink">Garment type:</strong>{" "}
                agbada, senator set, suit, evening gown, bridal wear, or custom fusion.
              </li>
              <li>
                <strong className="font-semibold text-ink">Occasion &amp; date:</strong>{" "}
                helps us confirm fabric availability and fitting milestones.
              </li>
              <li>
                <strong className="font-semibold text-ink">Location:</strong>{" "}
                whether you will visit our Lagos studio or require remote dispatch.
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Static Studio Map Placeholder Card & Hours */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-[2px] border border-border bg-surface-elevated p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Lagos Studio</span>
            </div>
            <p className="mt-3 font-display text-xl font-normal text-ink">
              {hasAddress
                ? siteConfig.address
                : "Lagos Atelier — Address Coming Soon"}
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
              <Clock className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
              <span>
                {hasHours
                  ? siteConfig.openingHours
                  : "Private fittings by appointment via WhatsApp"}
              </span>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-6 overflow-hidden rounded-[2px] border border-border bg-surface-muted">
              <iframe
                title={
                  hasAddress
                    ? `Google Map showing ${siteConfig.address}`
                    : "Google Map showing Lagos, Nigeria"
                }
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="aspect-[16/10] w-full border-0 block"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
              <span>
                {hasAddress
                  ? siteConfig.address
                  : "Lagos, Nigeria — exact studio pin shared upon appointment confirmation."}
              </span>
              <a
                href={mapExternalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold uppercase tracking-[0.12em] text-gold-ink transition-colors hover:text-ink"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
