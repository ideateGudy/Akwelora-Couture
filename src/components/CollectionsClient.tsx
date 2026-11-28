"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import { DesignCard } from "@/components/DesignCard";
import { useUiOverlay } from "@/components/UiOverlayContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Audience, Design, DesignCategory } from "@/types";

const PAGE_SIZE = 12;

type SortOption = "newest" | "price-asc" | "price-desc";

interface CollectionsClientProps {
  designs: Design[];
  filterOptions: {
    categories: DesignCategory[];
    audiences: Audience[];
    occasions: string[];
    fabrics: string[];
  };
}

export function CollectionsClient({
  designs,
  filterOptions,
}: CollectionsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { setOverlayOpen } = useUiOverlay();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const filterBtnRef = useRef<HTMLButtonElement>(null);
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);

  const activeCategory = searchParams.get("category") ?? "";
  const activeAudience = searchParams.get("audience") ?? "";
  const activeOccasion = searchParams.get("occasion") ?? "";
  const activeFabric = searchParams.get("fabric") ?? "";
  const activeQuery = searchParams.get("q") ?? "";
  const activeSort = (searchParams.get("sort") as SortOption | null) ?? "newest";
  const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const activePage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  useEffect(() => {
    setOverlayOpen("collections-filter-drawer", drawerOpen);
  }, [drawerOpen, setOverlayOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeDrawerBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        filterBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select, input, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const updateParams = (updates: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v) {
        next.delete(k);
      } else {
        next.set(k, v);
      }
    }
    if (resetPage) {
      next.delete("page");
    }
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clearAllFilters = () => {
    router.push(pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();

    const matched = designs.filter((d) => {
      if (activeCategory && d.category !== activeCategory) return false;
      if (activeAudience && d.audience !== activeAudience) return false;
      if (activeOccasion && !d.occasion.includes(activeOccasion)) return false;
      if (activeFabric && !d.fabric.includes(activeFabric)) return false;
      if (q) {
        const haystack = [
          d.name,
          d.category,
          d.audience,
          ...d.fabric,
          ...d.occasion,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (activeSort === "price-asc" || activeSort === "price-desc") {
        const aReq = a.startingPrice === "on-request";
        const bReq = b.startingPrice === "on-request";
        if (aReq && bReq) return 0;
        if (aReq) return 1;
        if (bReq) return -1;
        return activeSort === "price-asc"
          ? (a.startingPrice as number) - (b.startingPrice as number)
          : (b.startingPrice as number) - (a.startingPrice as number);
      }
      // Default: newest first
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [
    designs,
    activeCategory,
    activeAudience,
    activeOccasion,
    activeFabric,
    activeQuery,
    activeSort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(activePage, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const hasActiveFilters = Boolean(
    activeCategory ||
      activeAudience ||
      activeOccasion ||
      activeFabric ||
      activeQuery,
  );

  const customOrderHref = buildWhatsAppUrl({
    intent: "custom-order",
    extra: {
      note: activeQuery ? `Looking for: ${activeQuery}` : undefined,
    },
  });

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <label
          htmlFor="filter-category"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Category
        </label>
        <select
          id="filter-category"
          value={activeCategory}
          onChange={(e) => updateParams({ category: e.target.value || null })}
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">All categories</option>
          {filterOptions.categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Audience */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
          Audience
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {["", ...filterOptions.audiences].map((aud) => {
            const selected = activeAudience === aud;
            return (
              <button
                key={aud || "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => updateParams({ audience: aud || null })}
                className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  selected
                    ? "border-gold bg-gold text-[#14110C]"
                    : "border-border bg-surface-elevated text-ink hover:border-gold"
                }`}
              >
                {aud || "All"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div>
        <label
          htmlFor="filter-occasion"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Occasion
        </label>
        <select
          id="filter-occasion"
          value={activeOccasion}
          onChange={(e) => updateParams({ occasion: e.target.value || null })}
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">All occasions</option>
          {filterOptions.occasions.map((occ) => (
            <option key={occ} value={occ}>
              {occ}
            </option>
          ))}
        </select>
      </div>

      {/* Fabric */}
      <div>
        <label
          htmlFor="filter-fabric"
          className="block text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink"
        >
          Fabric
        </label>
        <select
          id="filter-fabric"
          value={activeFabric}
          onChange={(e) => updateParams({ fabric: e.target.value || null })}
          className="mt-2 min-h-[44px] w-full rounded-[2px] border border-border bg-surface-elevated px-3 text-sm text-ink"
        >
          <option value="">All fabrics</option>
          {filterOptions.fabrics.map((fab) => (
            <option key={fab} value={fab}>
              {fab}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-gold px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-surface-muted"
        >
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,4rem)] py-[clamp(3rem,6vw,5rem)]">
      {/* Editorial header */}
      <div className="border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          Bespoke Archive &middot; Lagos Atelier
        </p>
        <h1 className="mt-3 font-display text-2xl font-normal leading-[1.08] tracking-[-0.01em] text-ink">
          Collections
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-ink-muted">
          Fifteen signature silhouettes crafted to order across traditional
          aso-oke, brocade, French lace, silk, and bespoke tailoring.
        </p>
      </div>

      {/* Toolbar: Search, Sort, Mobile Filter trigger, Live result count */}
      <div className="mt-8 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="collections-search" className="sr-only">
              Search designs by name, category, fabric, or occasion
            </label>
            <input
              id="collections-search"
              type="search"
              value={activeQuery}
              onChange={(e) => updateParams({ q: e.target.value || null })}
              placeholder="Search name, fabric, occasion..."
              className="min-h-[44px] w-full rounded-[2px] border border-border bg-surface-elevated pr-3 pl-10 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <button
            ref={filterBtnRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-filter-drawer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-border bg-surface-elevated px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-gold lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p
            aria-live="polite"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted"
          >
            Showing {pageItems.length} of {filtered.length} design
            {filtered.length === 1 ? "" : "s"}
          </p>

          <div className="flex items-center gap-2">
            <label
              htmlFor="collections-sort"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Sort
            </label>
            <select
              id="collections-sort"
              value={activeSort}
              onChange={(e) =>
                updateParams({ sort: e.target.value || "newest" })
              }
              className="min-h-[44px] rounded-[2px] border border-border bg-surface-elevated px-3 text-sm text-ink"
            >
              <option value="newest">Newest first</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main layout: Desktop sidebar + 1/2/3 col grid */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside
          aria-label="Filter collections"
          className="hidden lg:col-span-3 lg:block"
        >
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9">
          {pageItems.length === 0 ? (
            <div className="rounded-[2px] border border-border bg-surface-elevated p-10 text-center">
              <h2 className="font-display text-xl font-normal text-ink">
                No matching designs found
              </h2>
              <p className="mx-auto mt-3 max-w-[46ch] text-sm text-ink-muted">
                Clear your active filters or speak with our atelier directly to
                commission a custom piece tailored to your occasion.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:bg-surface-muted"
                >
                  Clear filters
                </button>
                <a
                  href={customOrderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C] hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request a custom order</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((design) => (
                  <DesignCard key={design.slug} design={design} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Collections pagination"
                  className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-8"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() =>
                      updateParams({ page: String(currentPage - 1) }, false)
                    }
                    className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink disabled:opacity-40 hover:border-gold"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <button
                        key={p}
                        type="button"
                        aria-current={p === currentPage ? "page" : undefined}
                        onClick={() =>
                          updateParams({ page: p === 1 ? null : String(p) }, false)
                        }
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border text-xs font-semibold lining-nums ${
                          p === currentPage
                            ? "border-gold bg-gold text-[#14110C]"
                            : "border-border bg-surface-elevated text-ink hover:border-gold"
                        }`}
                      >
                        {p}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() =>
                      updateParams({ page: String(currentPage + 1) }, false)
                    }
                    className="inline-flex min-h-[44px] items-center rounded-[2px] border border-border px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink disabled:opacity-40 hover:border-gold"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div
          id="mobile-filter-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Filter collections"
          className="fixed inset-0 z-50 flex flex-col bg-surface text-ink lg:hidden"
        >
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-border px-[clamp(1.25rem,4vw,4rem)]">
            <h2 className="font-display text-xl font-normal text-ink">
              Filter Collections
            </h2>
            <button
              ref={closeDrawerBtnRef}
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                filterBtnRef.current?.focus();
              }}
              aria-label="Close filters"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-border text-ink hover:border-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-[clamp(1.25rem,4vw,4rem)] py-6">
            {renderFilterControls()}
          </div>
          <div className="shrink-0 border-t border-border px-[clamp(1.25rem,4vw,4rem)] py-4">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                filterBtnRef.current?.focus();
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14110C]"
            >
              Show {filtered.length} design{filtered.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
