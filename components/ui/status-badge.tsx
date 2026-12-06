import type { ArtworkStatus } from "@/data/artworks";
import { statusLabel } from "@/lib/artwork";
import { cn } from "@/lib/format";

const STATUS_STYLES: Record<ArtworkStatus, string> = {
  available: "bg-accent text-accent-foreground",
  reserved: "bg-muted text-foreground",
  sold: "bg-primary text-primary-foreground",
};

export function StatusBadge({ status, className }: { status: ArtworkStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        STATUS_STYLES[status],
        className,
      )}
    >
      {statusLabel(status)}
    </span>
  );
}
