import Link from "next/link";
import { artist } from "@/data/artist";
import { NAV_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-4 md:col-span-5">
          <p className="font-display text-4xl font-bold">{artist.brand}</p>
          <p className="max-w-sm text-base leading-relaxed opacity-80">{artist.tagline}</p>
          <p className="text-sm opacity-80">{artist.basedIn}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="mb-4 text-sm font-semibold tracking-widest uppercase opacity-70">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="mb-4 text-sm font-semibold tracking-widest uppercase opacity-70">Connect</p>
          <ul className="flex flex-col">
            <li>
              <a href={`mailto:${artist.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {artist.email}
              </a>
            </li>
            {artist.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm opacity-80 md:px-8">
          © {year} {artist.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
