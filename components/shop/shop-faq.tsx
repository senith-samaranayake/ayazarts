import { SectionHeading } from "@/components/section-heading";
import { shopFaq } from "@/data/copy";

export function ShopFaq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-4xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Questions" title="Good to know" id="faq-title" className="mb-12" />

      <ul className="divide-y-2 divide-border border-y-2 border-border">
        {shopFaq.map((item) => (
          <li key={item.question}>
            <details className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl font-medium">
                {item.question}
                <span aria-hidden="true" className="font-label text-2xl text-coral transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pt-4 pr-10 text-lg leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
