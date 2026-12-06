import { artist } from "@/data/artist";

export function StatementSection() {
  return (
    <section aria-labelledby="statement-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 lg:grid-cols-12">
        <h2 id="statement-title" className="font-display text-4xl leading-[1.05] font-bold lg:col-span-4">
          My artistic statement
        </h2>
        <div className="flex flex-col gap-6 text-lg leading-relaxed lg:col-span-7 lg:col-start-6">
          {artist.statement.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
