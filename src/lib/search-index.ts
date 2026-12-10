/**
 * Static page index for the global navigation search.
 * Mirrors the primary navigation and sector guides so results can deep-link
 * users straight to the right page instead of several click-depths away.
 */

export type SearchPage = {
  title: string;
  description: string;
  href: string;
  keywords: string[];
};

export const searchPages: SearchPage[] = [
  {
    title: "Official Directory",
    description: "Verified emergency, government, embassy & hospital contacts",
    href: "/directory",
    keywords: ["directory", "contacts", "phone", "numbers", "official", "emergency", "112", "115", "114", "tic", "embassy"],
  },
  {
    title: "Immigration & Visas",
    description: "Visas, residence permits and legal entry requirements",
    href: "/visa",
    keywords: ["visa", "immigration", "permit", "residence", "entry", "evisa", "passage"],
  },
  {
    title: "Corporate Setup",
    description: "Company registration, BRELA, tax and labour rules",
    href: "/corporate",
    keywords: ["company", "business", "registration", "brela", "tin", "tax", "incorporate", "license"],
  },
  {
    title: "Agriculture & Land",
    description: "Land tenure, crops, SAGCOT and agribusiness incentives",
    href: "/agriculture",
    keywords: ["agriculture", "farming", "land", "sagcot", "crops", "agribusiness"],
  },
  {
    title: "Mining & Resources",
    description: "Gold, tanzanite, royalties and mining licences",
    href: "/mining",
    keywords: ["mining", "gold", "tanzanite", "minerals", "royalties", "licence"],
  },
  {
    title: "Real Estate & Housing",
    description: "Finding a home, the broker system and rent",
    href: "/housing",
    keywords: ["housing", "rent", "real estate", "home", "broker", "property"],
  },
  {
    title: "Banking & Forex",
    description: "Local accounts, mobile money and USD policy",
    href: "/banking",
    keywords: ["bank", "banking", "forex", "money", "account", "mobile money", "bot"],
  },
  {
    title: "Infrastructure & Energy",
    description: "Rail, energy and digital connectivity",
    href: "/infrastructure",
    keywords: ["infrastructure", "energy", "rail", "electricity", "tanesco", "sgr"],
  },
  {
    title: "Technology & ICT",
    description: "Startups, fintech, hubs and telecommunications",
    href: "/technology",
    keywords: ["technology", "ict", "startup", "fintech", "tcra", "internet", "silicon zanzibar"],
  },
  {
    title: "Healthcare",
    description: "Hospital hierarchy, safety and insurance",
    href: "/healthcare",
    keywords: ["health", "hospital", "medical", "insurance", "clinic", "tmda"],
  },
  {
    title: "Wildlife & Safaris",
    description: "National parks, circuits and safari rules",
    href: "/wildlife",
    keywords: ["wildlife", "safari", "parks", "serengeti", "kilimanjaro", "tanapa", "zanzibar"],
  },
  {
    title: "Transport",
    description: "City travel, DART system and inter-city SGR",
    href: "/transport",
    keywords: ["transport", "dart", "sgr", "bus", "taxi", "ferry", "travel"],
  },
  {
    title: "Culture & History",
    description: "History, Ujamaa and national traditions",
    href: "/culture",
    keywords: ["culture", "history", "ujamaa", "traditions", "people"],
  },
  {
    title: "Food & Drink",
    description: "Swahili flavours and local dining etiquette",
    href: "/food-and-drink",
    keywords: ["food", "drink", "restaurant", "swahili", "cuisine", "dining"],
  },
  {
    title: "Entertainment",
    description: "Music, sports, nightlife and cinema",
    href: "/entertainment",
    keywords: ["entertainment", "music", "nightlife", "sports", "cinema"],
  },
  {
    title: "Swahili Phrasebook",
    description: "Essential Swahili phrases for daily life and work",
    href: "/phrasebook",
    keywords: ["swahili", "kiswahili", "language", "phrasebook", "phrases", "speak"],
  },
  {
    title: "Accommodation",
    description: "Short and long-stay accommodation options",
    href: "/accommodation",
    keywords: ["accommodation", "hotel", "stay", "apartment", "guest house"],
  },
  {
    title: "Etiquette & Tips",
    description: "Cultural etiquette and practical visitor tips",
    href: "/etiquette",
    keywords: ["etiquette", "tips", "customs", "manners", "greetings"],
  },
  {
    title: "Expert Manuals",
    description: "All 18 sector guides in one place",
    href: "/guides",
    keywords: ["guides", "manuals", "sectors", "all guides", "index"],
  },
  {
    title: "News",
    description: "Latest Tanzania business and current affairs",
    href: "/news",
    keywords: ["news", "updates", "current affairs", "headlines"],
  },
  {
    title: "About Tanzania Reach",
    description: "Who we are and how this portal works",
    href: "/about",
    keywords: ["about", "mission", "team", "tanzania reach"],
  },
  {
    title: "Contact",
    description: "Direct desk, inquiries and support",
    href: "/contact",
    keywords: ["contact", "help", "support", "inquiry", "desk", "email", "phone"],
  },
];

/** Simple keyword + title match over the static page index. */
export function searchPageHits(query: string, limit = 5): SearchPage[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored = searchPages
    .map((page) => {
      const haystack = `${page.title} ${page.description} ${page.keywords.join(" ")}`.toLowerCase();
      if (haystack.includes(q)) {
        // Prefer title/keyword hits over description-only matches.
        const strong = page.title.toLowerCase().includes(q) || page.keywords.some((k) => k.includes(q));
        return { page, score: strong ? 2 : 1 };
      }
      // Token match: every word of the query appears somewhere.
      const tokens = q.split(/\s+/).filter(Boolean);
      if (tokens.length > 1 && tokens.every((t) => haystack.includes(t))) {
        return { page, score: 1 };
      }
      return null;
    })
    .filter((entry): entry is { page: SearchPage; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.page);
}
