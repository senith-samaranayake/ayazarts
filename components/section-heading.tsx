import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  level?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, id, level = "h2" }: SectionHeadingProps) {
  const Heading = level;

  return (
    <div className="flex flex-col gap-5">
      <p className="inline-flex w-fit items-center gap-3 text-sm font-semibold opacity-80">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-current" />
        {eyebrow}
      </p>
      <Heading id={id} className="font-display text-4xl leading-[1.02] font-bold text-balance md:text-6xl">
        {title}
      </Heading>
    </div>
  );
}
