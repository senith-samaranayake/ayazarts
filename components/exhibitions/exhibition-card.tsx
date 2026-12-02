import { ButtonLink } from "@/components/ui/button-link";
import type { Exhibition } from "@/data/exhibitions";

type ExhibitionCardProps = {
  exhibition: Exhibition;
};

export function ExhibitionCard({ exhibition }: ExhibitionCardProps) {
  return (
    <li className="flex flex-col gap-3 border-t border-gold pt-6">
      <p className="text-sm uppercase tracking-[0.15em] text-muted">{exhibition.date}</p>
      <h3 className="font-display text-2xl leading-tight text-ink">{exhibition.title}</h3>
      {exhibition.role && <p className="text-sm font-medium text-ink">Role: {exhibition.role}</p>}
      <p className="text-muted">{exhibition.venue}</p>
      <p className="leading-relaxed">{exhibition.description}</p>
      <div className="mt-auto pt-2">
        <ButtonLink href={exhibition.href} variant="ghost" ariaLabel={`${exhibition.linkLabel}: ${exhibition.title}`}>
          {exhibition.linkLabel}
        </ButtonLink>
      </div>
    </li>
  );
}
