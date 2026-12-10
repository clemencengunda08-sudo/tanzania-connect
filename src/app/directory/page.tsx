import type { Metadata } from "next";
import { getSectorMeta } from "@/lib/sector-metadata";
import { DirectoryExplorer } from "@/components/directory-explorer";

const meta = getSectorMeta("directory")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  alternates: {
    canonical: "https://www.tanzaniareach.com/directory",
  },
  openGraph: {
    type: "article",
    url: "https://www.tanzaniareach.com/directory",
    siteName: "Tanzania Reach",
    title: meta.ogTitle,
    description: meta.ogDescription,
    locale: "en_US",
    images: [
      {
        url: "https://www.tanzaniareach.com/og-image.png",
        width: 1200,
        height: 630,
        alt: meta.ogTitle,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@tanzaniareach",
    title: meta.ogTitle,
    description: meta.ogDescription,
    images: ["https://www.tanzaniareach.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function DirectoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-28 md:pt-32 p-6 md:p-12 max-w-4xl mx-auto space-y-12">

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Contacts Directory</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Essential support and emergency contacts for foreigners in Tanzania.
          </p>
        </div>

        <DirectoryExplorer />
      </main>
    </div>
  )
}
