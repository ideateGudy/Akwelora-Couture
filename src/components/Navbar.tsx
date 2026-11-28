"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useUiOverlay } from "@/components/UiOverlayContext";
import { gsap } from "@/lib/gsap";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/bespoke-process", label: "Bespoke Process" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const { setOverlayOpen } = useUiOverlay();
  const lastScrollY = useRef(0);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (menuOpen) setMenuOpen(false);
    if (hidden) setHidden(false);
  }

  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const shouldHide = hidden && !menuOpen;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(el, { yPercent: shouldHide ? -100 : 0, opacity: shouldHide ? 0 : 1 });
      return;
    }

    gsap.to(el, {
      yPercent: shouldHide ? -100 : 0,
      opacity: shouldHide ? 0 : 1,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [hidden, menuOpen]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      if (y <= 80) {
        setHidden(false);
      } else if (y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOverlayOpen("mobile-nav", menuOpen);
  }, [menuOpen, setOverlayOpen]);

  // Focus trap, Esc key, and body scroll lock when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [menuOpen]);

  const overDarkHero = isHome && !scrolled;
  const whatsappHref = buildWhatsAppUrl({ intent: "consultation" });

  return (
    <>
      <header
        ref={headerRef}
        data-band={overDarkHero ? "dark" : undefined}
        onFocusCapture={() => setHidden(false)}
        className={`z-40 w-full transition-[background-color,border-color,color] duration-300 ${
          isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
        } ${
          overDarkHero
            ? "bg-transparent text-band-ink"
            : "border-b border-border bg-surface/95 text-ink backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-[clamp(1.25rem,4vw,4rem)]">
          <Link
            href="/"
            aria-label="Akwelora Couture — Home"
            className="inline-flex min-h-[44px] items-center"
          >
            <Logo
              tone={overDarkHero ? "light" : "auto"}
              className="h-11 w-auto"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:transition-transform after:duration-300 after:ease-out ${
                    overDarkHero
                      ? active
                        ? "text-band-gold after:scale-x-100 after:bg-band-gold"
                        : "text-band-ink hover:text-band-gold after:scale-x-0 after:bg-band-gold hover:after:scale-x-100"
                      : active
                        ? "text-gold-ink after:scale-x-100 after:bg-gold-ink"
                        : "text-ink hover:text-gold-ink after:scale-x-0 after:bg-gold-ink hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle overDark={overDarkHero} />

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden min-h-[44px] items-center gap-2 rounded-[2px] px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:inline-flex ${
                overDarkHero
                  ? "bg-band-gold text-band-bg hover:bg-band-gold-ink"
                  : "bg-gold text-[#14110C] hover:bg-[color-mix(in_srgb,var(--gold)_85%,white)]"
              }`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border transition-colors lg:hidden ${
                overDarkHero
                  ? "border-band-border text-band-ink hover:border-band-gold"
                  : "border-border text-ink hover:border-gold"
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-band="dark"
          className="fixed inset-0 z-50 flex flex-col bg-band-bg text-band-ink lg:hidden"
        >
          <div className="flex h-20 items-center justify-between border-b border-band-border px-[clamp(1.25rem,4vw,4rem)]">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="Akwelora Couture — Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <Logo tone="light" className="h-11 w-auto" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-band-border text-band-ink hover:border-band-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-center gap-2 px-[clamp(1.25rem,4vw,4rem)]"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[48px] items-center border-b border-band-border/60 font-display text-xl text-band-ink transition-colors hover:text-band-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-band-border px-[clamp(1.25rem,4vw,4rem)] py-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-band-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-band-bg hover:bg-band-gold-ink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <Link
              href="/book-a-fitting"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] border border-band-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-band-ink hover:bg-band-elevated"
            >
              Book a Fitting
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
