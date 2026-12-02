import { ButtonLink } from "@/components/ui/button-link";
import { ExhibitionCard } from "@/components/exhibitions/exhibition-card";
import { SectionHeading } from "@/components/section-heading";
import { exhibitionsNewestFirst } from "@/data/exhibitions";

const TEASER_COUNT = 3;

export function ExhibitionsTeaser() {
  const latest = exhibitionsNewestFirst().slice(0, TEASER_COUNT);

  return (
    <section aria-labelledby="exhibitions-teaser-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="exhibitions-teaser-title" eyebrow="Exhibitions and press" title="Recent shows" />
        <ButtonLink href="/exhibitions" variant="secondary">
          All exhibitions and press
        </ButtonLink>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
        {latest.map((exhibition) => (
          <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
        ))}
      </ul>
    </section>
  );
}
