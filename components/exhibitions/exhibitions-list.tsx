import { ExhibitionCard } from "@/components/exhibitions/exhibition-card";
import { exhibitionsNewestFirst } from "@/data/exhibitions";

export function ExhibitionsList() {
  const items = exhibitionsNewestFirst();

  return (
    <ol className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((exhibition, index) => (
        <ExhibitionCard key={exhibition.id} exhibition={exhibition} index={index} />
      ))}
    </ol>
  );
}
