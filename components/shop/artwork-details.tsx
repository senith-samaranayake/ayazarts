import Link from "next/link";
import type { Artwork } from "@/data/artworks";
import { formatSize, orientationOf, priceLabel, statusLabel } from "@/lib/artwork";
import { artworkMailtoUrl, artworkWhatsAppUrl } from "@/lib/inquiry";
import { ButtonLink } from "@/components/ui/button-link";
import { StatusBadge } from "@/components/ui/status-badge";

type ArtworkDetailsProps = {
  artwork: Artwork;
  previous: Artwork;
  next: Artwork;
};

const ORIENTATION_LABELS = { vertical: "Vertical", square: "Square", horizontal: "Horizontal" } as const;

export function ArtworkDetails({ artwork, previous, next }: ArtworkDetailsProps) {
  const specs = [
    { label: "Medium", value: artwork.medium },
    { label: "Dimensions", value: formatSize(artwork) },
    { label: "Format", value: ORIENTATION_LABELS[orientationOf(artwork)] },
    { label: "Status", value: statusLabel(artwork.status) },
    { label: "Price", value: priceLabel(artwork) },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center gap-3">
        <StatusBadge status={artwork.status} />
      </div>

      <dl className="divide-y divide-line border-y border-line">
        {specs.map((spec) => (
          <div key={spec.label} className="flex items-baseline justify-between gap-6 py-3">
            <dt className="text-sm text-muted">{spec.label}</dt>
            <dd className="text-right font-medium text-ink">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <section id="inquire" aria-labelledby="inquire-title" className="scroll-mt-24">
        <h2 id="inquire-title" className="font-display text-3xl">
          Inquire about this work
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Send a message on WhatsApp for the fastest reply, or write by email. Prices are agreed directly with the artist.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={artworkWhatsAppUrl(artwork)}>Inquire on WhatsApp</ButtonLink>
          <ButtonLink href={artworkMailtoUrl(artwork)} variant="secondary">
            Email the artist
          </ButtonLink>
        </div>
      </section>

      <nav aria-label="Other works" className="flex justify-between gap-4 border-t border-line pt-6 text-sm">
        <Link href={`/shop/${previous.slug}`} className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline">
          ← {previous.title}
        </Link>
        <Link href={`/shop/${next.slug}`} className="inline-flex min-h-11 items-center text-right text-ink underline-offset-4 hover:underline">
          {next.title} →
        </Link>
      </nav>
    </div>
  );
}
