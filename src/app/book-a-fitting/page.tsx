import type { Metadata } from "next";
import { BookFittingForm } from "@/components/BookFittingForm";
import { isClientPlaceholder, siteConfig } from "@/config/site";
import { getDesigns } from "@/data/designs";

export const metadata: Metadata = {
  title: "Book a Fitting",
  description:
    "Schedule a private bespoke fitting or consultation at Akwelora Couture in Lagos via WhatsApp.",
};

export default function BookAFittingPage() {
  const designs = getDesigns().map(({ slug, name, category }) => ({
    slug,
    name,
    category,
  }));

  const hasAddress = !isClientPlaceholder(siteConfig.address);
  const hasHours = !isClientPlaceholder(siteConfig.openingHours);

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)]">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: What a fitting involves + Studio summary */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
            Private Appointment &middot; Lagos
          </p>
          <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
            Book a Fitting
          </h1>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted">
            Every bespoke fitting is a calm, one-to-one session with our
            cutters. We review fabric swatches in natural light, confirm your
            silhouette, and take anatomical measurements in person.
          </p>

          <div className="mt-8 space-y-5 border-t border-border pt-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                What to Expect
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>1. Consultation on occasion, climate, and proportion.</li>
                <li>2. Inspection of aso-oke, brocade, French lace, or silk swatches.</li>
                <li>3. Anatomical measurement or basted garment refinement.</li>
              </ul>
            </div>

            <div className="rounded-[2px] border border-border bg-surface-elevated p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                Lagos Atelier
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                {hasAddress
                  ? siteConfig.address
                  : "Lagos studio address coming soon—shared upon appointment confirmation."}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {hasHours
                  ? siteConfig.openingHours
                  : "By private appointment via WhatsApp."}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Zero-collection WhatsApp builder form */}
        <div className="lg:col-span-7">
          <BookFittingForm designs={designs} />
        </div>
      </div>
    </div>
  );
}
