import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-2",
  secondary: "border border-ink/30 text-ink hover:border-ink hover:bg-ink/5",
  ghost: "text-ink underline underline-offset-8 hover:decoration-2",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
};

const BASE_CLASSES =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-6 text-sm font-medium transition-colors duration-200 active:translate-y-px motion-reduce:transition-none";

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function ButtonLink({ href, children, variant = "primary", className, ariaLabel }: ButtonLinkProps) {
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
        {children}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
