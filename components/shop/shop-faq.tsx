import { SectionHeading } from "@/components/section-heading";
import { shopFaq } from "@/data/copy";

export function ShopFaq() {
  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading id="faq-title" eyebrow="Questions" title="Buying and shipping" />
        </div>

        <div className="divide-y divide-line border-y border-line md:col-span-7 md:col-start-6">
          {shopFaq.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium text-ink">
                {item.question}
                <span aria-hidden="true" className="text-2xl text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
