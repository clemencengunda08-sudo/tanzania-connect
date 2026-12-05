import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Compass, FileText, Globe2 } from "lucide-react";

const startingPoints = [
  { href: "/visa", title: "Visit & relocate", description: "Understand visas, permits and entry requirements.", icon: Globe2, number: "01" },
  { href: "/corporate", title: "Start a business", description: "Explore company registration and the essentials.", icon: BriefcaseBusiness, number: "02" },
  { href: "/guides", title: "Explore sectors", description: "Find practical guides to Tanzania's opportunities.", icon: Compass, number: "03" },
  { href: "/directory", title: "Find an institution", description: "Connect with relevant offices and organisations.", icon: FileText, number: "04" },
];

/** A useful, server-rendered starting point before the more visual editorial sections. */
export function HomeQuickLinks() {
  return (
    <section aria-labelledby="start-here-title" className="relative bg-white px-5 py-14 sm:px-8 md:py-20 lg:px-12 dark:bg-kilimanjaro-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-tanzania-700 dark:text-tanzania-300">A place to begin</p>
            <h2 id="start-here-title" className="text-3xl font-bold tracking-tight text-kilimanjaro-950 sm:text-4xl dark:text-white">What brings you to Tanzania?</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">From your first visit to your next business decision, find the information you need to take the next step.</p>
          </div>
          <Link href="/guides" className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-tanzania-700 hover:text-tanzania-900 dark:text-tanzania-300 dark:hover:text-white">
            Explore all guides <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {startingPoints.map(({ href, title, description, icon: Icon, number }) => (
            <Link key={href} href={href} className="group flex min-h-[210px] flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-tanzania-500/50 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]">
              <div className="mb-6 flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tanzania-500/10 text-tanzania-700 dark:text-tanzania-300"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{number}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-tanzania-700 dark:text-tanzania-300">Discover <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
