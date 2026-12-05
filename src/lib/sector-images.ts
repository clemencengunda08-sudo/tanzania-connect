/**
 * @fileOverview Single source of truth for sector hero images.
 *
 * Google (Search results, Discover, Google Images) picks a page's thumbnail
 * from, in order: the image actually rendered on the page, `og:image`,
 * JSON-LD `Article.image`, and the image sitemap. Every sector page used to
 * point og:image / Twitter / JSON-LD at a generic `/og-image.png` that did
 * not even exist in /public — so Google had no valid image to show.
 *
 * Each entry below is the exact hero image already rendered on that page
 * (same Cloudinary URL), so the thumbnail Google shows always matches the
 * picture visitors see. Keep `url` in sync with the `<Image src=...>` hero
 * in `src/app/<slug>/page.tsx`.
 */

export const SITE_URL = "https://www.tanzaniareach.com";

/** Fallback social image — generated into public/og-image.png (1200×630). */
export const SITE_OG_IMAGE = `${SITE_URL}/og-image.png`;

/** Homepage hero (Mount Kilimanjaro), as rendered by HeroSection. */
export const HOME_HERO_IMAGE = {
  url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202019/tanzania_connect/static/mount-kilimanjaro.jpg",
  alt: "Mount Kilimanjaro snow cap at sunrise, Tanzania",
};

export type SectorImage = { url: string; alt: string };

export const sectorImages: Record<string, SectorImage> = {
  agriculture: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201969/tanzania_connect/static/agriculture-tanzania.jpg",
    alt: "Coffee farm in the Tanzanian highlands — agriculture and agribusiness in Tanzania",
  },
  banking: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201976/tanzania_connect/static/banking.jpg",
    alt: "Banking, mobile money and finance in Tanzania",
  },
  corporate: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201983/tanzania_connect/static/corporate.jpg",
    alt: "Corporate business in Dar es Salaam, Tanzania",
  },
  culture: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201984/tanzania_connect/static/culture-banner.jpg",
    alt: "Tanzanian culture, customs and society",
  },
  entertainment: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201971/tanzania_connect/static/arusha-town.jpg",
    alt: "Acacia tree at sunset on the savanna near Arusha, Tanzania — entertainment and lifestyle",
  },
  "food-and-drink": {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202054/tanzania_connect/static/zanzibar-rooftop.jpg",
    alt: "Traditional Swahili dining on a Zanzibar rooftop overlooking the ocean",
  },
  healthcare: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202006/tanzania_connect/static/healthcare-banner.jpg",
    alt: "Healthcare and medical facilities in Tanzania",
  },
  housing: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201988/tanzania_connect/static/dar-es-salaam-housing.png",
    alt: "Dar es Salaam housing and real estate skyline, Tanzania",
  },
  infrastructure: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202013/tanzania_connect/static/infrastructure-banner.jpg",
    alt: "Infrastructure, transport and utilities in Tanzania",
  },
  mining: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202018/tanzania_connect/static/mining-banner.png",
    alt: "Mining and minerals sector in Tanzania — gold, tanzanite and lithium",
  },
  technology: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202048/tanzania_connect/static/tanzania-tech-hub.png",
    alt: "Dar es Salaam technology and innovation hub, Tanzania",
  },
  transport: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202051/tanzania_connect/static/transport-banner.jpg",
    alt: "Transport and navigation in Tanzania — roads, SGR railway and ports",
  },
  visa: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202052/tanzania_connect/static/zanzibar-beach.jpg",
    alt: "Zanzibar beach, Tanzania — visa and immigration entry point",
  },
  wildlife: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784202034/tanzania_connect/static/serengeti-safari.jpg",
    alt: "Serengeti National Park landscape at golden hour — wildlife and safaris in Tanzania",
  },
  phrasebook: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201984/tanzania_connect/static/culture-banner.jpg",
    alt: "Swahili culture and language in Tanzania — essential phrasebook",
  },
  news: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201988/tanzania_connect/static/dar-es-salaam-housing.png",
    alt: "Dar es Salaam skyline, Tanzania — latest news",
  },
  contact: {
    url: "https://res.cloudinary.com/dwykuhmp5/image/upload/v1784201989/tanzania_connect/static/dar-es-salaam.jpg",
    alt: "Dar es Salaam, Tanzania — contact Tanzania Reach",
  },
};

/** Hero image for a slug, falling back to the generic social image. */
export function getSectorImage(slug: string): SectorImage {
  return sectorImages[slug] ?? { url: SITE_OG_IMAGE, alt: "Tanzania Reach — Expert Portal for Investors & Professionals" };
}
