"use client";

import { useMemo, useState } from "react";
import { ExhibitionCard } from "@/components/exhibitions/exhibition-card";
import type { Exhibition } from "@/data/exhibitions";
import { cn } from "@/lib/format";

type ExhibitionsListProps = {
  exhibitions: Exhibition[];
};

export function ExhibitionsList({ exhibitions }: ExhibitionsListProps) {
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");

  const years = useMemo(
    () => [...new Set(exhibitions.flatMap((item) => (item.year ? [item.year] : [])))].sort((a, b) => b - a),
    [exhibitions],
  );
  const visible = useMemo(
    () => (selectedYear === "all" ? exhibitions : exhibitions.filter((item) => item.year === selectedYear)),
    [exhibitions, selectedYear],
  );

  const options: Array<{ value: number | "all"; label: string }> = [
    { value: "all", label: "All" },
    ...years.map((year) => ({ value: year, label: String(year) })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter by year" className="flex flex-wrap gap-2">
        {options.map((option) => {
          const pressed = selectedYear === option.value;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => setSelectedYear(option.value)}
              className={cn(
                "min-h-11 rounded-full border px-5 text-sm transition-colors",
                pressed ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "entry" : "entries"}
      </p>

      <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((exhibition) => (
          <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
        ))}
      </ul>
    </>
  );
}
