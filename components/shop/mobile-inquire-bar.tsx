import type { Artwork } from "@/data/artworks";
import { ButtonLink } from "@/components/ui/button-link";
import { artworkWhatsAppUrl } from "@/lib/inquiry";

export function MobileInquireBar({ artwork }: { artwork: Artwork }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 backdrop-blur-md md:hidden">
      <ButtonLink href={artworkWhatsAppUrl(artwork)} className="w-full">
        Inquire on WhatsApp
      </ButtonLink>
    </div>
  );
}
