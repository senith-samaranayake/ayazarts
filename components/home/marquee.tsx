import { artist } from "@/data/artist";

const ITEMS = [...artist.mediums, "Painter", "Sculptor", "Visual Arts Teacher", "Event Organizer"];

function MarqueeCopy({ hidden }: { hidden: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-10 font-display text-3xl font-bold md:text-5xl">
          {item}
          <span aria-hidden="true" className="size-4 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Mediums and roles" className="overflow-hidden bg-primary py-6 text-primary-foreground">
      <div className="animate-marquee flex w-max">
        <MarqueeCopy hidden={false} />
        <MarqueeCopy hidden />
      </div>
    </section>
  );
}
