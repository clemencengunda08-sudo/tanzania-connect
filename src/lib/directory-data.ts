/**
 * Official Directory dataset — single source of truth for the /directory page
 * and the global navigation search.
 *
 * Keep this module dependency-free (no React, no CSS classes) so it can be
 * imported from both server and client components without bundle or
 * Tailwind-class-generation side effects.
 */

export type DirectoryContact = {
  name: string;
  tel: string;
  detail: string;
  web?: string;
};

export type DirectoryCategory = {
  category: string;
  items: DirectoryContact[];
};

/** A contact with the name of the category it belongs to. */
export type DirectoryMatch = DirectoryContact & { category: string };

export const directoryCategories: DirectoryCategory[] = [
  {
    category: "Emergency Services",
    items: [
      { name: "Police Emergency", tel: "112", detail: "Toll-free national line" },
      { name: "Medical / Ambulance", tel: "115", detail: "Emergency medical response" },
      { name: "Fire Department", tel: "114", detail: "Fire emergencies" },
    ],
  },
  {
    category: "Investment & Business Authorities",
    items: [
      { name: "TIC — Tanzania Investment Centre", tel: "+255 22 211 6328", detail: "Dar es Salaam HQ - Investment facilitation & derivative land rights", web: "www.tic.go.tz" },
      { name: "BRELA — Business Registrations Agency", tel: "+255 22 221 2800", detail: "Dar es Salaam - Company incorporation & business licensing", web: "www.brela.go.tz" },
      { name: "TRA — Revenue Authority Toll-Free", tel: "+255 800 780 078", detail: "National - Taxpayer registration, TIN issuance & customs", web: "www.tra.go.tz" },
      { name: "ZIPA — Zanzibar Investment Authority", tel: "+255 24 223 3026", detail: "Zanzibar - Investment promotions & offshore licenses", web: "www.zipa.go.tz" },
      { name: "TIC Zanzibar Branch Desk", tel: "+255 24 223 3712", detail: "Zanzibar - Coordination & facilitation of mainland projects", web: "www.tic.go.tz" },
    ],
  },
  {
    category: "Travel & Immigration Authorities",
    items: [
      { name: "Immigration Department HQ", tel: "+255 26 232 4645", detail: "Dodoma - Visas, residence & student permit clearances", web: "www.immigration.go.tz" },
      { name: "Labor Department (PMO-LYED)", tel: "+255 22 211 7266", detail: "Dar es Salaam/Dodoma - Work permits & employee clearances", web: "www.kazi.go.tz" },
      { name: "Julius Nyerere Int'l Airport (JNIA)", tel: "+255 22 284 2400", detail: "Dar es Salaam - Main entry airport customer service", web: "www.taa.go.tz" },
      { name: "Kilimanjaro Int'l Airport (KIA)", tel: "+255 27 255 4252", detail: "Northern Circuit - Tourist and charter flights coordination", web: "www.kadco.co.tz" },
    ],
  },
  {
    category: "Infrastructure & Utilities",
    items: [
      { name: "TANESCO — National Electricity Emergency", tel: "951", detail: "National - Power outage & emergency reporting", web: "www.tanesco.co.tz" },
      { name: "TANESCO HQ Dodoma", tel: "+255 22 219 4400", detail: "Dodoma - Commercial and industrial power applications", web: "www.tanesco.co.tz" },
      { name: "DAWASA — Dar es Salaam Water Supply", tel: "+255 800 110 064", detail: "Dar es Salaam - Toll-free water connections & leaks reporting", web: "www.dawasa.go.tz" },
      { name: "TCRA — Telecoms & Internet Regulator", tel: "+255 22 219 9760", detail: "Dar es Salaam - Telecom spectrum & digital licensing", web: "www.tcra.go.tz" },
    ],
  },
  {
    category: "Business Associations & Chambers",
    items: [
      { name: "TPSF — Tanzania Private Sector Foundation", tel: "+255 22 212 9433", detail: "Dar es Salaam - Umbrella private sector advocacy body", web: "www.tpsf.or.tz" },
      { name: "TCCIA — Chamber of Commerce & Agriculture", tel: "+255 22 211 9436", detail: "National - Export certificates of origin & trade disputes", web: "www.tccia.com" },
      { name: "AmCham — American Chamber of Commerce", tel: "+255 784 616 111", detail: "Dar es Salaam - US-Tanzania bilateral business network", web: "www.amcham.co.tz" },
      { name: "ZATI — Zanzibar Tourism Investors Association", tel: "+255 24 223 3712", detail: "Zanzibar - Private advocacy body for hospitality investors", web: "www.zati.or.tz" },
    ],
  },
  {
    category: "Embassies & High Commissions",
    items: [
      { name: "USA Embassy", tel: "+255 22 229 4000", detail: "Dar es Salaam - Slipway Road, Masaki", web: "tz.usembassy.gov" },
      { name: "UK High Commission", tel: "+255 22 229 0000", detail: "Dar es Salaam - Umoja House", web: "gov.uk/world/tanzania" },
      { name: "EU Delegation", tel: "+255 22 216 4500", detail: "Dar es Salaam - Umoja House", web: "eeas.europa.eu/tanzania" },
      { name: "Chinese Embassy", tel: "+255 22 266 8080", detail: "Dar es Salaam - Kajifikiri Road", web: "tz.china-embassy.gov.cn" },
      { name: "Indian High Commission", tel: "+255 22 211 5171", detail: "Dar es Salaam - Shaaban Robert St", web: "hcidar.gov.in" },
      { name: "Kenyan High Commission", tel: "+255 22 211 3055", detail: "Dar es Salaam - Kijitonyama", web: "dar-es-salaam.highcommission.go.ke" },
      { name: "German Embassy", tel: "+255 22 211 7409", detail: "Dar es Salaam - Umoja House", web: "daressalam.diplo.de" },
    ],
  },
  {
    category: "Hospital Facilities",
    items: [
      { name: "Aga Khan Hospital", tel: "+255 22 211 5151", detail: "Dar es Salaam - Ocean Road, International Standard", web: "www.agakhanhospitals.org" },
      { name: "Arusha Lutheran Medical Center", tel: "+255 27 254 8030", detail: "Arusha City - Suye Road", web: "www.almc.or.tz" },
      { name: "KCMC Hospital", tel: "+255 27 275 4377", detail: "Moshi - Kilimanjaro Region, Referral Center", web: "www.kcmc.ac.tz" },
    ],
  },
];

/** Filter directory entries by query. Preserves category grouping and page order. */
export function filterDirectory(query: string): DirectoryCategory[] {
  const q = query.trim().toLowerCase();
  if (!q) return directoryCategories;

  return directoryCategories
    .map((group) => ({
      category: group.category,
      items: group.items.filter((item) =>
        [item.name, item.detail, item.tel, item.web ?? "", group.category]
          .join(" ")
          .toLowerCase()
          .includes(q),
      ),
    }))
    .filter((group) => group.items.length > 0);
}

/** Flatten filtered results for compact lists (e.g. the nav search dropdown). */
export function searchDirectory(query: string, limit = 6): DirectoryMatch[] {
  return filterDirectory(query)
    .flatMap((group) =>
      group.items.map((item) => ({ ...item, category: group.category })),
    )
    .slice(0, limit);
}

const EMERGENCY_QUERY_HINTS = [
  "emergency",
  "police",
  "ambulance",
  "fire",
  "accident",
  "crime",
  "urgent",
  "sos",
  "112",
  "115",
  "114",
];

/** True when the query looks like an urgent request — emergency lines surface first. */
export function isEmergencyQuery(query: string): boolean {
  const q = query.trim().toLowerCase();
  return q.length > 0 && EMERGENCY_QUERY_HINTS.some((hint) => q.includes(hint));
}

/** The verified national emergency lines (Police / Ambulance / Fire). */
export const emergencyContacts: DirectoryContact[] = directoryCategories[0].items;
