import { cn } from "@/lib/format";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: string;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, id, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      <p className="flex items-center gap-3 font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {index && <span className="font-display text-lg tracking-normal text-coral">{index}</span>}
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-4xl leading-[1.05] font-semibold text-balance md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
