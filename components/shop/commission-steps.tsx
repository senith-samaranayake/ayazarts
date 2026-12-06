import { commissionSteps } from "@/data/copy";

export function CommissionSteps() {
  return (
    <section aria-labelledby="commission-steps-title" className="bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <h2 id="commission-steps-title" className="mb-12 font-display text-4xl font-bold md:text-6xl">
          How a commission works
        </h2>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {commissionSteps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-4 rounded-[2rem] bg-card p-8">
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-full bg-accent font-display text-xl font-bold text-accent-foreground"
              >
                {index + 1}
              </span>
              <h3 className="font-display text-2xl font-bold">{step.title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
