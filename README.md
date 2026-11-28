# Ayaz Arts Portfolio

A responsive React, Vite and TypeScript-backed portfolio and inquiry shop for Ayaz Ekici. The app uses React Router for pages, GSAP + ScrollTrigger for subtle reveal motion, Lenis for desktop smooth scrolling, and Framer Motion for route transitions. Reduced-motion settings disable the heavier motion.

## Add an artwork

Add one typed object to `data/artworks.ts`, giving it a unique `id`, URL-safe `slug`, title, dimensions, medium, status and image path. Drop the original image into `public/assets/img/portfolio/` and set its path to `/assets/img/portfolio/<filename>`. Prices are optional; until one is supplied, the storefront displays “Price on request.” Artwork detail pages are generated from the slug.

The supplied `public/assets/img/` filenames are preserved as delivered. Do not rename or replace the source artwork images.

## Routes

- `/` Home
- `/about` About the Artist
- `/gallery` Filterable portfolio with keyboard-operable lightbox
- `/shop` Originals and inquiry links
- `/shop/:slug` Artwork detail
- `/exhibitions` Exhibitions & Press
- `/resume` Printable resume (use the browser print dialog to save as PDF)
- `/contact` Contact and mailto-based inquiry form

The contact form validates fields with Zod, then opens the visitor’s email application; no contact data is stored by this static site. Add a server endpoint if direct delivery is needed later. The Graphic Design Specialist entry remains in `data/timeline.ts` with `showUnverified` disabled until its dates are confirmed.
