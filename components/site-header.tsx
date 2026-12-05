"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GeometricMark } from "@/components/illustrations/doodles";
import { cn } from "@/lib/format";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 font-display text-3xl leading-none font-bold text-foreground uppercase"
        >
          <GeometricMark className="size-8 text-coral transition-transform duration-500 group-hover:rotate-12" />
          <span>
            Ayaz <span className="text-coral">Arts</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center px-4 font-label text-sm font-semibold tracking-[0.12em] uppercase transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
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
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex min-h-11 items-center border-2 border-primary px-5 font-label text-sm font-semibold tracking-[0.12em] text-primary uppercase md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
          <span className="sr-only"> navigation</span>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!menuOpen} className="border-t border-border bg-background md:hidden">
        <ul className="grid gap-px p-4">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center px-4 font-display text-2xl font-bold uppercase",
                    active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
