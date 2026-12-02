import { ButtonLink } from "@/components/ui/button-link";
import { artist } from "@/data/artist";
import { commissionWhatsAppUrl } from "@/lib/inquiry";

export function ContactDetails() {
  return (
    <section aria-labelledby="contact-details-title" className="flex flex-col gap-10">
      <h2 id="contact-details-title" className="sr-only">
        Contact details
      </h2>

      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <dt className="text-sm text-muted">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${artist.email}`} className="text-lg text-ink underline underline-offset-4">
              {artist.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Phone and WhatsApp</dt>
          <dd className="mt-1 text-lg text-ink">{artist.phone}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Based in</dt>
          <dd className="mt-1 text-lg text-ink">{artist.basedIn}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href={commissionWhatsAppUrl()}>Message on WhatsApp</ButtonLink>
      </div>

      <nav aria-label="Social profiles">
        <ul className="flex flex-col gap-1">
          {artist.socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
              >
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
