import Link from "next/link";
import { artist } from "@/data/artist";
import { NAV_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line print:hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink">{artist.name}</p>
          <p className="mt-3 text-muted">{artist.tagline}</p>
          <p className="mt-2 text-muted">Based in {artist.basedIn}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2">
          <a href={`mailto:${artist.email}`} className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline">
            {artist.email}
          </a>
          <a href={artist.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline">
            WhatsApp {artist.phone}
          </a>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {artist.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {artist.name}
          </p>
          <a href="#top" className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
