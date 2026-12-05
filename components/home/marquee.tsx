import { GeometricMark } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

const TERMS = [...artist.mediums, "Painter", "Sculptor", "Visual Arts Teacher", "Event Organizer"];

function MarqueeRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {TERMS.map((term) => (
        <li key={term} className="flex items-center gap-8">
          <span className="font-display text-4xl font-bold whitespace-nowrap uppercase md:text-5xl">{term}</span>
          <GeometricMark className="size-6 text-coral" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="relative -rotate-1 overflow-hidden bg-primary py-6 text-primary-foreground">
      <p className="sr-only">Mediums and roles: {TERMS.join(", ")}</p>
      <div className="flex w-max animate-marquee">
        <MarqueeRun />
        <MarqueeRun hidden />
      </div>
    </div>
  );
}
