'use client';

/**
 * GlobalSearch — visible <input type="search"> for the navigation bar (and
 * mobile drawer). Surfaces the Official Directory (emergency lines, agencies,
 * embassies, hospitals) and the sector manuals from any page, instead of
 * requiring several click-depths to discover them.
 *
 * - Typing filters directory contacts and key pages instantly.
 * - Enter jumps to the Official Directory filtered by the query (`/directory?q=`).
 * - Urgent queries (e.g. "emergency", "112") pin the verified emergency lines first.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Phone,
  FileText,
  ShieldAlert,
  CornerDownLeft,
  X,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  emergencyContacts,
  isEmergencyQuery,
  searchDirectory,
} from '@/lib/directory-data';
import { searchPageHits } from '@/lib/search-index';
import { useOutsideClick } from '@/hooks/use-outside-click';

type HitKind = 'emergency' | 'directory' | 'page';

type Hit = {
  kind: HitKind;
  id: string;
  title: string;
  subtitle: string;
  href: string;
  Icon: LucideIcon;
};

type Group = { label: string; hits: Hit[] };

function buildGroups(query: string): Group[] {
  const q = query.trim();

  if (!q) {
    // Empty query: emergency lines + discovery shortcuts.
    return [
      {
        label: 'Emergency numbers',
        hits: emergencyContacts.map((item) => ({
          kind: 'emergency' as const,
          id: `tel-${item.tel}`,
          title: item.name,
          subtitle: `${item.detail} · ${item.tel}`,
          href: `tel:${item.tel}`,
          Icon: ShieldAlert,
        })),
      },
      {
        label: 'Quick access',
        hits: [
          {
            kind: 'page' as const,
            id: 'page-directory',
            title: 'Official Directory',
            subtitle: 'Verified contacts for emergencies, agencies & embassies',
            href: '/directory',
            Icon: FileText,
          },
          {
            kind: 'page' as const,
            id: 'page-guides',
            title: 'Expert Manuals',
            subtitle: '18 sector guides — visas, business, tax and more',
            href: '/guides',
            Icon: FileText,
          },
        ],
      },
    ];
  }

  const groups: Group[] = [];

  if (isEmergencyQuery(q)) {
    groups.push({
      label: 'Emergency numbers',
      hits: emergencyContacts.map((item) => ({
        kind: 'emergency' as const,
        id: `tel-${item.tel}`,
        title: item.name,
        subtitle: `${item.detail} · ${item.tel}`,
        href: `tel:${item.tel}`,
        Icon: ShieldAlert,
      })),
    });
  }

  const directoryHits = searchDirectory(q, 5).map((item) => ({
    kind: 'directory' as const,
    id: `dir-${item.name}`,
    title: item.name,
    subtitle: `${item.category} · ${item.tel}`,
    href: `/directory?q=${encodeURIComponent(item.name)}`,
    Icon: Phone,
  }));
  if (directoryHits.length > 0) {
    groups.push({ label: 'Directory', hits: directoryHits });
  }

  const pageHits = searchPageHits(q, 5).map((page) => ({
    kind: 'page' as const,
    id: `page-${page.href}`,
    title: page.title,
    subtitle: page.description,
    href: page.href,
    Icon: FileText,
  }));
  if (pageHits.length > 0) {
    groups.push({ label: 'Guides & pages', hits: pageHits });
  }

  return groups;
}

export function GlobalSearch({
  variant = 'bar',
  scrolled = false,
  className,
}: {
  variant?: 'bar' | 'drawer';
  scrolled?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const groups = useMemo(() => buildGroups(query), [query]);
  const flatHits = useMemo(() => groups.flatMap((group) => group.hits), [groups]);

  // Close and reset when navigating.
  useEffect(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(-1);
  }, [pathname]);

  useOutsideClick(containerRef, () => {
    setOpen(false);
    setActiveIndex(-1);
  }, open);

  const navigateTo = (hit: Hit) => {
    setOpen(false);
    setActiveIndex(-1);
    if (hit.href.startsWith('tel:')) {
      window.location.href = hit.href;
      return;
    }
    router.push(hit.href);
  };

  const submitQuery = () => {
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    router.push(`/directory?q=${encodeURIComponent(q)}`);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (open) {
        setOpen(false);
        setActiveIndex(-1);
      } else if (query) {
        setQuery('');
      }
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
        return;
      }
      if (flatHits.length === 0) return;
      setActiveIndex((current) => {
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        return (current + delta + flatHits.length) % flatHits.length;
      });
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const active = activeIndex >= 0 ? flatHits[activeIndex] : undefined;
      if (open && active) {
        navigateTo(active);
      } else {
        submitQuery();
      }
    }
  };

  const isDrawer = variant === 'drawer';
  const optionBaseId = isDrawer ? 'drawer-search-option' : 'nav-search-option';

  const input = (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2',
          scrolled && !isDrawer ? 'text-slate-500 dark:text-white/60' : 'text-white/70',
        )}
      />
      <input
        ref={inputRef}
        type="search"
        name="q"
        role="combobox"
        aria-label="Search the portal — directory, contacts and guides"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={`${optionBaseId}-list`}
        aria-activedescendant={activeIndex >= 0 ? `${optionBaseId}-${activeIndex}` : undefined}
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Search directory & guides…"
        className={cn(
          'h-9 w-full rounded-full border pl-8 pr-7 text-[12px] font-medium transition-all focus:outline-none focus:ring-2',
          scrolled && !isDrawer
            ? 'border-slate-200 bg-slate-100/80 text-slate-900 placeholder:text-slate-500 focus:border-tanzania-500 focus:ring-tanzania-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/50 dark:focus:border-tanzania-400'
            : 'border-white/15 bg-white/10 text-white placeholder:text-white/60 focus:border-tanzania-300 focus:ring-tanzania-400/30',
        )}
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className={cn(
            'absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 transition-colors',
            scrolled && !isDrawer
              ? 'text-slate-400 hover:text-slate-700 dark:text-white/50 dark:hover:text-white'
              : 'text-white/60 hover:text-white',
          )}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );

  const results = (
    <>
      {groups.length === 0 ? (
        <div className="px-3 py-4 text-center">
          <p className="text-[13px] font-semibold text-slate-600 dark:text-white/70">
            No matches for “{query.trim()}”
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-white/50">
            Press Enter to search the Official Directory anyway.
          </p>
        </div>
      ) : (
        groups.map((group) => (
          <div key={group.label} role="group" aria-label={group.label}>
            <div className="px-3 pt-2 pb-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 dark:text-white/40">
              {group.label}
            </div>
            {group.hits.map((hit) => {
              const index = flatHits.indexOf(hit);
              const active = index === activeIndex;
              return (
                <button
                  key={hit.id}
                  id={`${optionBaseId}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => navigateTo(hit)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                    active
                      ? 'bg-slate-100 dark:bg-white/10'
                      : 'hover:bg-slate-50 dark:hover:bg-white/5',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                      hit.kind === 'emergency'
                        ? 'bg-red-500/10 text-red-500'
                        : 'bg-tanzania-500/10 text-tanzania-600 dark:text-tanzania-300',
                    )}
                  >
                    <hit.Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-slate-800 dark:text-white">
                      {hit.title}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500 dark:text-white/55">
                      {hit.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))
      )}
      <div className="mt-1 flex items-center gap-1.5 border-t border-slate-200/70 px-3 py-2 text-[10px] font-semibold text-slate-400 dark:border-white/10 dark:text-white/40">
        <CornerDownLeft className="h-3 w-3" />
        <span>
          Enter searches the Official Directory{query.trim() ? ` for “${query.trim()}”` : ''}
        </span>
      </div>
    </>
  );

  if (isDrawer) {
    return (
      <div ref={containerRef} className={cn('w-full', className)} role="search">
        {input}
        {open && (
          <div
            id={`${optionBaseId}-list`}
            role="listbox"
            aria-label="Search results"
            className="mt-2 max-h-[19rem] overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-1.5"
          >
            {results}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn('relative', className)} role="search">
      {input}
      {open && (
        <div
          id={`${optionBaseId}-list`}
          role="listbox"
          aria-label="Search results"
          className="absolute right-0 top-full z-50 mt-2 max-h-[22rem] w-[21rem] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-kilimanjaro-950/95"
        >
          {results}
        </div>
      )}
    </div>
  );
}
