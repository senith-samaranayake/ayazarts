export type ArtworkStatus = "available" | "sold" | "reserved";

export type ArtworkImage = {
  src: string;
  width: number;
  height: number;
};

export type Artwork = {
  id: string;
  slug: string;
  title: string;
  medium: string;
  widthCm: number;
  heightCm: number;
  image: ArtworkImage;
  status: ArtworkStatus;
  /** Optional until prices are supplied. When set, the shop shows it instead of "Price on request". */
  price?: number;
  currency: "AED";
  featured: boolean;
};

const ACRYLIC_ON_CANVAS = "Acrylic on canvas";

const portfolioImage = (file: string, width: number, height: number): ArtworkImage => ({
  src: `/assets/img/portfolio/${file}.jpg`,
  width,
  height,
});

export const artworks: Artwork[] = [
  {
    id: "h1",
    slug: "the-yacht-at-sunset",
    title: "The Yacht at Sunset",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 50,
    heightCm: 100,
    image: portfolioImage("h1", 3060, 3825),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h2",
    slug: "the-shades-of-blue",
    title: "The Shades of Blue",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 70,
    heightCm: 100,
    image: portfolioImage("h2", 3060, 3060),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h3",
    slug: "al-samer-flower",
    title: "Al Samer Flower",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 70,
    heightCm: 100,
    image: portfolioImage("h3", 1599, 899),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h4",
    slug: "calligraphy",
    title: "Calligraphy",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 35,
    heightCm: 50,
    image: portfolioImage("h4", 1600, 1200),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h5",
    slug: "the-vertical-flowers-i",
    title: "The Vertical Flowers I",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 30,
    heightCm: 80,
    image: portfolioImage("h5", 3060, 3825),
    status: "available",
    currency: "AED",
    featured: false,
  },
  {
    id: "h6",
    slug: "the-vertical-flowers-ii",
    title: "The Vertical Flowers II",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 30,
    heightCm: 80,
    image: portfolioImage("h6", 3060, 3825),
    status: "available",
    currency: "AED",
    featured: false,
  },
  {
    id: "h7",
    slug: "the-poppy",
    title: "The Poppy",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 50,
    heightCm: 50,
    image: portfolioImage("h7", 3060, 4080),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h8",
    slug: "the-magnificent-purple",
    title: "The Magnificent Purple",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 50,
    heightCm: 100,
    image: portfolioImage("h8", 960, 1280),
    status: "available",
    currency: "AED",
    featured: true,
  },
  {
    id: "h9",
    slug: "the-vertical-flowers-iii",
    title: "The Vertical Flowers III",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 30,
    heightCm: 80,
    image: portfolioImage("h9", 3060, 3825),
    status: "available",
    currency: "AED",
    featured: false,
  },
  {
    id: "h10",
    slug: "the-poppy-on-top",
    title: "The Poppy on Top",
    medium: ACRYLIC_ON_CANVAS,
    widthCm: 70,
    heightCm: 100,
    image: portfolioImage("h10", 3060, 3825),
    status: "available",
    currency: "AED",
    featured: false,
  },
];

export const featuredArtworks = artworks.filter((artwork) => artwork.featured);

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((artwork) => artwork.slug === slug);
}
