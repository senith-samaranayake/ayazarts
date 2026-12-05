import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type ButtonVariant = "primary" | "coral" | "outline";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
};

const BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-label text-sm font-semibold tracking-wide transition duration-300 ease-out motion-reduce:transition-none";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground shadow-[5px_5px_0_var(--coral)] hover:-translate-y-0.5",
  coral: "bg-coral text-on-coral shadow-[5px_5px_0_var(--primary)] hover:-translate-y-0.5",
  outline: "border-2 border-primary text-primary hover:bg-blush",
};

export function ButtonLink({ href, children, variant = "primary", external = false, className }: ButtonLinkProps) {
  const classes = cn(BASE, VARIANTS[variant], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
