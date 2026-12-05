import { statusLabel } from "@/lib/artwork";
import type { ArtworkStatus } from "@/data/artworks";
import { cn } from "@/lib/format";

const STATUS_STYLES: Record<ArtworkStatus, string> = {
  available: "bg-muted-blue text-primary",
  reserved: "bg-beige text-foreground",
  sold: "bg-blush text-foreground",
};

export function StatusBadge({ status, className }: { status: ArtworkStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 font-label text-xs font-bold tracking-wider uppercase",
        STATUS_STYLES[status],
        className,
      )}
    >
      {statusLabel(status)}
    </span>
  );
}
