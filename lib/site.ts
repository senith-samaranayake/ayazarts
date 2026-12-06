export const SITE_URL = "https://www.ayazarts.com";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/shop", label: "Shop" },
  { href: "/exhibitions", label: "Exhibitions" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
