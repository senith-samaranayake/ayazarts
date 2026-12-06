import { ExhibitionCard } from "@/components/exhibitions/exhibition-card";
import { exhibitionsNewestFirst } from "@/data/exhibitions";

export function ExhibitionsList() {
  return (
    <ul className="flex flex-col gap-6">
      {exhibitionsNewestFirst().map((exhibition) => (
        <li key={exhibition.id}>
          <ExhibitionCard exhibition={exhibition} />
        </li>
      ))}
    </ul>
  );
}
