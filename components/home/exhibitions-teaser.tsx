import { exhibitionDateLabel } from "@/components/exhibitions/exhibition-card";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { exhibitionsNewestFirst } from "@/data/exhibitions";

export function ExhibitionsTeaser() {
  const latest = exhibitionsNewestFirst().slice(0, 3);

  return (
    <section aria-labelledby="exhibitions-teaser-title" className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Exhibitions" title="Shows and press" id="exhibitions-teaser-title" />
        <ButtonLink href="/exhibitions" variant="outline">
          All exhibitions
        </ButtonLink>
      </div>

      <ul className="divide-y divide-border border-y border-border">
        {latest.map((exhibition) => (
          <li key={exhibition.id} className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
            <p className="text-sm font-semibold text-muted-foreground md:col-span-2">
              {exhibitionDateLabel(exhibition.date)}
            </p>
            <p className="font-display text-xl font-bold md:col-span-6">{exhibition.title}</p>
            <p className="text-base text-muted-foreground md:col-span-4">{exhibition.venue}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
