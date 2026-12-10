'use client';

/**
 * DirectoryExplorer — client-side search/filter over the Official Directory.
 * Reads `?q=` from the URL (populated by the global navigation search) and
 * renders the same grouped contact cards as before.
 */

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Phone,
  Globe,
  Shield,
  Heart,
  Landmark,
  Briefcase,
  Compass,
  Zap,
  Building2,
  Search,
  SearchX,
  type LucideIcon,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { directoryCategories, filterDirectory } from '@/lib/directory-data';

const categoryIcon: Record<string, LucideIcon> = {
  'Emergency Services': Shield,
  'Investment & Business Authorities': Briefcase,
  'Travel & Immigration Authorities': Compass,
  'Infrastructure & Utilities': Zap,
  'Business Associations & Chambers': Building2,
  'Embassies & High Commissions': Landmark,
  'Hospital Facilities': Heart,
};

const categoryColor: Record<string, string> = {
  'Emergency Services': 'border-red-500 bg-red-50/50 dark:bg-red-950/10',
  'Investment & Business Authorities': 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/10',
  'Travel & Immigration Authorities': 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/10',
  'Infrastructure & Utilities': 'border-yellow-500 bg-yellow-50/50 dark:bg-yellow-950/10',
  'Business Associations & Chambers': 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/10',
  'Embassies & High Commissions': 'border-tanzania-500 bg-tanzania-50/50 dark:bg-tanzania-950/10',
  'Hospital Facilities': 'border-green-500 bg-green-50/50 dark:bg-green-950/10',
};

function DirectoryContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');

  // Stay in sync with ?q= (e.g. submitted from the global nav search).
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const filtered = useMemo(() => filterDirectory(query), [query]);
  const isFiltering = query.trim().length > 0;
  const matchCount = filtered.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="space-y-10">
      {/* Directory search */}
      <div className="relative w-full max-w-xl">
        <Search
          aria-hidden="true"
          className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          name="directory-q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the directory — names, numbers, offices…"
          aria-label="Search the Official Directory"
          className="h-12 w-full rounded-2xl border border-primary/15 bg-muted/40 pl-11 pr-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
        {isFiltering && (
          <p className="mt-2 text-xs font-semibold text-muted-foreground" role="status">
            {matchCount === 0
              ? `No directory entries match “${query.trim()}”`
              : `${matchCount} ${matchCount === 1 ? 'entry' : 'entries'} matching “${query.trim()}”`}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        /* Zero state — point to the sector manuals instead */
        <div className="rounded-3xl border border-dashed border-primary/20 bg-muted/30 p-10 text-center space-y-4">
          <SearchX aria-hidden="true" className="mx-auto h-10 w-10 text-primary/60" />
          <h2 className="text-2xl font-headline font-bold">Nothing in the directory matches that</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Try a different name, number or office — or search the 18 expert sector manuals for
            guidance on visas, business, tax and more.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/guides?q=${encodeURIComponent(query.trim())}`}
              className="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Search expert manuals →
            </Link>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex items-center rounded-full border border-primary/20 px-6 py-2.5 text-sm font-bold hover:bg-muted transition-colors"
            >
              Show all contacts
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-12">
          {filtered.map((section) => {
            const SectionIcon = categoryIcon[section.category] ?? Shield;
            return (
              <section key={section.category} className="space-y-6">
                <div className="flex items-center gap-4 border-b pb-4">
                  <div className="p-3 bg-primary/10 rounded-2xl">
                    <SectionIcon aria-hidden="true" className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-headline text-3xl font-bold">{section.category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.items.map((item) => (
                    <Card
                      key={item.name}
                      className={`border-l-[6px] shadow-sm rounded-2xl ${categoryColor[section.category] ?? ''} bg-card`}
                    >
                      <CardHeader className="pb-4">
                        <CardTitle className="text-xl">{item.name}</CardTitle>
                        <CardDescription className="text-md">{item.detail}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-3 font-black text-2xl text-primary">
                          <Phone aria-hidden="true" className="h-5 w-5" />
                          {item.tel}
                        </div>
                        {item.web && (
                          <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                            <Globe aria-hidden="true" className="h-4 w-4" />
                            {item.web}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DirectoryFallback() {
  return (
    <div className="grid gap-12" aria-hidden="true">
      {directoryCategories.map((section) => (
        <section key={section.category} className="space-y-6">
          <div className="flex items-center gap-4 border-b pb-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-headline text-3xl font-bold">{section.category}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.items.map((item) => (
              <Card
                key={item.name}
                className={`border-l-[6px] shadow-sm rounded-2xl ${categoryColor[section.category] ?? ''} bg-card`}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl">{item.name}</CardTitle>
                  <CardDescription className="text-md">{item.detail}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 font-black text-2xl text-primary">
                    <Phone aria-hidden="true" className="h-5 w-5" />
                    {item.tel}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function DirectoryExplorer() {
  // Suspense boundary is REQUIRED: useSearchParams() bails out of static
  // prerendering for the whole page otherwise.
  return (
    <Suspense fallback={<DirectoryFallback />}>
      <DirectoryContent />
    </Suspense>
  );
}
