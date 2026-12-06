"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { artist } from "@/data/artist";
import { cn } from "@/lib/format";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-full bg-primary px-4 py-2.5 text-primary-foreground md:px-6">
        <Link href="/" className="flex items-center gap-3 font-display text-xl font-bold">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-foreground"
          >
            AA
          </span>
          <span>{artist.brand}</span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors hover:bg-primary-foreground/10",
                      active ? "bg-accent text-accent-foreground hover:bg-accent" : "",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent md:inline-flex"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex size-11 items-center justify-center rounded-full bg-primary-foreground/10 xl:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="mx-auto mt-3 max-w-7xl rounded-3xl bg-primary p-4 text-primary-foreground xl:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-base font-medium hover:bg-primary-foreground/10"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
