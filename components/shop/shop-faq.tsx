import { shopFaq } from "@/data/copy";

export function ShopFaq() {
  return (
    <section aria-labelledby="shop-faq-title" className="mx-auto max-w-4xl px-5 py-24 md:px-8">
      <h2 id="shop-faq-title" className="mb-12 font-display text-4xl font-bold md:text-6xl">
        Questions about buying
      </h2>
      <div className="divide-y divide-border border-y border-border">
        {shopFaq.map((item) => (
          <details key={item.question} className="group py-6">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45 motion-reduce:transition-none">
                +
              </span>
            </summary>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
