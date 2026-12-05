import { SectionHeading } from "@/components/section-heading";
import { artist } from "@/data/artist";

export function StatementSection() {
  return (
    <section aria-labelledby="statement-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="statement-title" eyebrow="Statement" title="Artist statement" />
        </div>
        <div className="space-y-6 text-xl leading-relaxed text-muted md:col-span-7 md:col-start-6">
          {artist.statement.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-20 border-l-2 border-gold pl-6 md:ml-[calc(33.333%+1.5rem)]">
        <h3 className="text-sm uppercase tracking-[0.2em] text-muted">Vision</h3>
        <p className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-snug tracking-tight text-ink md:text-4xl">{artist.vision}</p>
      </div>
    </section>
  );
}
