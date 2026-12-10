"use client";

import { useEffect, useState } from "react";
import { getResearchContent } from "@/lib/content";
import { BookOpen, ExternalLink, Award } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { ResearchContent } from "@/types";

export default function ResearchPage() {
  const [content, setContent] = useState<ResearchContent | null>(null);

  useEffect(() => {
    let isMounted = true;
    getResearchContent().then((res) => {
      if (isMounted) setContent(res);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!content) {
    return <LoadingState />;
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{content.pageHeader.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            {content.pageHeader.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.pageHeader.description}
          </p>
        </div>

        {/* Publications List */}
        {content.items.length === 0 ? (
          <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Daftar publikasi riset sedang dalam pembaruan.
          </div>
        ) : (
          <div className="space-y-6">
            {content.items.map((pub) => (
              <div
                key={pub.id}
                className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-950/80 px-2.5 py-0.5 text-xs font-mono text-cyan-800 dark:text-cyan-300 uppercase">
                    {pub.division}
                  </span>
                  <div className="flex items-center gap-1.5 border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-mono text-amber-700 dark:text-amber-300">
                    <Award className="h-3.5 w-3.5" />
                    <span>{pub.indexing}</span>
                  </div>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {pub.title}
                </h2>

                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Penulis: {pub.authors.join(", ")}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pub.abstract}
                </p>

                <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                    {pub.journal} ({pub.year})
                  </span>
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors font-medium"
                  >
                    <span>Buka Akses DOI</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
