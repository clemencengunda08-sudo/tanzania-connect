import type { MetadataRoute } from "next";
import { HOME_HERO_IMAGE, sectorImages, SITE_OG_IMAGE } from "@/lib/sector-images";

const BASE_URL = "https://www.tanzaniareach.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Primary Static Pages - Only clean canonical URLs.
  // `images` entries are picked up by Google Images / Discover, so every
  // route lists the real hero photo rendered on that page.
  const routes = [
    { url: "", priority: 1.0, changefreq: "daily", images: [HOME_HERO_IMAGE.url, SITE_OG_IMAGE] },
    { url: "/about", priority: 0.8, changefreq: "monthly", images: [HOME_HERO_IMAGE.url] },
    { url: "/directory", priority: 0.8, changefreq: "monthly", images: [SITE_OG_IMAGE] },
    { url: "/guides", priority: 0.9, changefreq: "weekly", images: [SITE_OG_IMAGE] },
    { url: "/news", priority: 0.9, changefreq: "daily", images: sectorImages.news ? [sectorImages.news.url] : [SITE_OG_IMAGE] },
    { url: "/visa", priority: 0.9, changefreq: "monthly", images: sectorImages.visa ? [sectorImages.visa.url] : [SITE_OG_IMAGE] },
    { url: "/corporate", priority: 0.8, changefreq: "monthly", images: sectorImages.corporate ? [sectorImages.corporate.url] : [SITE_OG_IMAGE] },
    { url: "/banking", priority: 0.8, changefreq: "monthly", images: sectorImages.banking ? [sectorImages.banking.url] : [SITE_OG_IMAGE] },
    { url: "/technology", priority: 0.8, changefreq: "monthly", images: sectorImages.technology ? [sectorImages.technology.url] : [SITE_OG_IMAGE] },
    { url: "/mining", priority: 0.8, changefreq: "monthly", images: sectorImages.mining ? [sectorImages.mining.url] : [SITE_OG_IMAGE] },
    { url: "/agriculture", priority: 0.8, changefreq: "monthly", images: sectorImages.agriculture ? [sectorImages.agriculture.url] : [SITE_OG_IMAGE] },
    { url: "/infrastructure", priority: 0.8, changefreq: "monthly", images: sectorImages.infrastructure ? [sectorImages.infrastructure.url] : [SITE_OG_IMAGE] },
    { url: "/housing", priority: 0.8, changefreq: "monthly", images: sectorImages.housing ? [sectorImages.housing.url] : [SITE_OG_IMAGE] },
    { url: "/accommodation", priority: 0.8, changefreq: "monthly", images: [SITE_OG_IMAGE] },
    { url: "/transport", priority: 0.8, changefreq: "monthly", images: sectorImages.transport ? [sectorImages.transport.url] : [SITE_OG_IMAGE] },
    { url: "/healthcare", priority: 0.8, changefreq: "monthly", images: sectorImages.healthcare ? [sectorImages.healthcare.url] : [SITE_OG_IMAGE] },
    { url: "/wildlife", priority: 0.8, changefreq: "monthly", images: sectorImages.wildlife ? [sectorImages.wildlife.url] : [SITE_OG_IMAGE] },
    { url: "/culture", priority: 0.8, changefreq: "monthly", images: sectorImages.culture ? [sectorImages.culture.url] : [SITE_OG_IMAGE] },
    { url: "/food-and-drink", priority: 0.8, changefreq: "monthly", images: sectorImages["food-and-drink"] ? [sectorImages["food-and-drink"].url] : [SITE_OG_IMAGE] },
    { url: "/entertainment", priority: 0.8, changefreq: "monthly", images: sectorImages.entertainment ? [sectorImages.entertainment.url] : [SITE_OG_IMAGE] },
    { url: "/phrasebook", priority: 0.8, changefreq: "monthly", images: sectorImages.phrasebook ? [sectorImages.phrasebook.url] : [SITE_OG_IMAGE] },
    { url: "/etiquette", priority: 0.8, changefreq: "monthly", images: sectorImages.culture ? [sectorImages.culture.url] : [SITE_OG_IMAGE] },
    { url: "/privacy", priority: 0.3, changefreq: "yearly" },
    { url: "/terms", priority: 0.3, changefreq: "yearly" },
    { url: "/cookies", priority: 0.3, changefreq: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified: now,
    changeFrequency: route.changefreq as any,
    priority: route.priority,
    ...("images" in route && route.images ? { images: route.images } : {}),
  }));
}
