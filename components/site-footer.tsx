import Link from "next/link";
import { Cloud, Sparkle, Squiggle } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";
import { NAV_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden bg-primary text-primary-foreground">
      <Cloud className="pointer-events-none absolute -top-6 right-6 hidden w-40 text-coral/30 md:block" />
      <Sparkle className="pointer-events-none absolute top-10 left-1/3 hidden size-8 text-coral md:block" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-3 md:px-8">
        <div className="flex flex-col gap-4">
          <p className="font-display text-4xl font-semibold">
            Ayaz <span className="text-blush">Arts</span>
          </p>
          <p className="max-w-sm text-base leading-relaxed text-primary-foreground/85">{artist.tagline}</p>
          <Squiggle className="w-28 text-coral" />
        </div>

        <div className="flex flex-col gap-3 text-base">
          <p className="font-label text-sm font-medium tracking-[0.18em] text-blush uppercase">Contact</p>
          <a className="min-h-11 underline-offset-4 hover:underline" href={`mailto:${artist.email}`}>
            {artist.email}
          </a>
          <a className="min-h-11 underline-offset-4 hover:underline" href={artist.whatsappUrl}>
            WhatsApp {artist.phone}
          </a>
          <p className="text-primary-foreground/85">{artist.basedIn}</p>
        </div>

        <div className="flex flex-col gap-6">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:underline" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-wrap gap-2">
            {artist.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-primary-foreground/30 px-4 text-sm font-medium hover:bg-primary-foreground hover:text-primary"
                >
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-primary-foreground/80 md:px-8">
          © {year} {artist.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
