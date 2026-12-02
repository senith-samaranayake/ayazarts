import { cn } from "@/lib/format";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  id: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, id, description, as = "h2", className }: SectionHeadingProps) {
  const Heading = as;
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="text-sm uppercase tracking-[0.2em] text-muted">{eyebrow}</p>}
      <Heading id={id} className="mt-3 font-display text-4xl leading-tight text-ink md:text-6xl">
        {title}
      </Heading>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted">{description}</p>}
    </header>
  );
}
