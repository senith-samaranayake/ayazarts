type MarqueeProps = {
  items: readonly string[];
};

// The list is rendered twice for a seamless loop. The second copy is hidden from assistive tech.
export function Marquee({ items }: MarqueeProps) {
  return (
    <div className="overflow-hidden bg-accent py-5 text-on-accent">
      <div className="marquee-track flex w-max animate-marquee font-display text-3xl font-extrabold uppercase tracking-tight md:text-6xl">
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} className="flex shrink-0" aria-hidden={duplicate || undefined}>
            {items.map((item) => (
              <li key={`${String(duplicate)}-${item}`} className="flex items-center whitespace-nowrap pr-10">
                {item}
                <span aria-hidden="true" className="ml-10 text-gold">
                  ·
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
