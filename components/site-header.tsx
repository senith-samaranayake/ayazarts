"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { artist } from "@/data/artist";
import { cn } from "@/lib/format";
import { NAV_LINKS } from "@/lib/site";

const HIDE_AFTER_PX = 160;

function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      setIsHidden(y > lastY && y > HIDE_AFTER_PX);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md transition-transform duration-300 motion-reduce:transition-none print:hidden",
          isHidden && !isMenuOpen && "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
          <Link href="/" className="font-display text-xl font-extrabold tracking-[-0.03em] text-ink">
            {artist.brand}
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center text-sm underline-offset-8 transition-colors",
                        active
                          ? "text-ink underline decoration-accent decoration-2"
                          : "text-muted hover:text-ink hover:underline hover:decoration-line",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={menuToggleRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium text-ink lg:hidden"
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <MobileMenu pathname={pathname} onClose={closeMenu} onNavigate={() => setIsMenuOpen(false)} />
      )}
    </>
  );
}

type MobileMenuProps = {
  pathname: string;
  onClose: () => void;
  onNavigate: () => void;
};

function MobileMenu({ pathname, onClose, onNavigate }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keeps Tab focus inside the full-screen menu until it is dismissed.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex flex-col bg-paper px-5 pb-10 pt-4 lg:hidden"
    >
      <div className="flex h-12 items-center justify-between">
        <span className="font-display text-xl text-ink">{artist.brand}</span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium text-ink"
        >
          Close
        </button>
      </div>

      <nav aria-label="Mobile" className="mt-10">
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center font-display text-4xl",
                    active ? "text-accent" : "text-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="mt-auto text-sm text-muted">
        <a href={`mailto:${artist.email}`} className="text-ink underline underline-offset-4">
          {artist.email}
        </a>
      </p>
    </div>
  );
}
