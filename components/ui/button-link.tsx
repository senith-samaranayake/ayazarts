import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type ButtonVariant = "primary" | "outline" | "accent" | "inverse";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/85",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
  accent: "bg-accent text-accent-foreground hover:brightness-95",
  inverse: "border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", external = false, className, children }: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-sm font-semibold transition-colors motion-reduce:transition-none",
    VARIANT_CLASSES[variant],
    className,
  );
  const content = (
    <>
      {children}
      <ArrowIcon />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
