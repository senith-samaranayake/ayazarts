import { artist } from "@/data/artist";

export function ContactDetails() {
  const telephone = artist.phone.replace(/\s/g, "");

  return (
    <div className="flex flex-col gap-8">
      <dl className="grid gap-6">
        <div className="flex flex-col gap-1">
          <dt className="font-label text-sm font-semibold text-muted-foreground">Email</dt>
          <dd>
            <a className="inline-flex min-h-11 items-center text-lg font-medium underline-offset-4 hover:underline" href={`mailto:${artist.email}`}>
              {artist.email}
            </a>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-label text-sm font-semibold text-muted-foreground">Phone and WhatsApp</dt>
          <dd className="flex flex-wrap gap-x-6">
            <a className="inline-flex min-h-11 items-center text-lg font-medium underline-offset-4 hover:underline" href={`tel:${telephone}`}>
              {artist.phone}
            </a>
            <a
              className="inline-flex min-h-11 items-center text-lg font-medium underline-offset-4 hover:underline"
              href={artist.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-label text-sm font-semibold text-muted-foreground">Based in</dt>
          <dd className="text-lg">{artist.basedIn}</dd>
        </div>
      </dl>

      <ul className="flex flex-wrap gap-2">
        {artist.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border-2 border-border px-5 font-label text-sm font-semibold hover:bg-blush"
            >
              {social.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
