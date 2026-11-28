import Link from "next/link";

export default function DesignNotFound() {
  return (
    <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center px-[clamp(1.25rem,4vw,4rem)] py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
        404 &middot; Design Not Found
      </p>
      <h1 className="mt-3 font-display text-2xl font-normal text-ink">
        This piece could not be found.
      </h1>
      <p className="mt-3 max-w-[44ch] text-base text-ink-muted">
        Explore our full bespoke archive or contact the Lagos atelier to
        commission a custom silhouette.
      </p>
      <Link
        href="/collections"
        className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-gold px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C]"
      >
        Browse Collections
      </Link>
    </div>
  );
}
