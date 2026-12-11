"use client";

import { useEffect, useState } from "react";
import { getFacultyContent } from "@/lib/content";
import Link from "next/link";
import { Calendar, Award, ArrowRight } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import { ContentImage } from "@/components/ui/ContentImage";
import type { FacultyContent } from "@/types";

export default function FacultyPage() {
  const [content, setContent] = useState<FacultyContent | null>(null);

  useEffect(() => {
    let isMounted = true;
    getFacultyContent().then((res) => {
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
            <span>{content.pageHeader.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            {content.pageHeader.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.pageHeader.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-white/10 p-px">
          {content.items.map((doc) => (
            <Link
              key={doc.slug}
              href={`/faculty/detail?slug=${encodeURIComponent(doc.slug)}`}
              className="group bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-14 w-14 border border-slate-200 dark:border-white/15 bg-[#e7ede7] dark:bg-slate-900 overflow-hidden shrink-0">
                    <ContentImage
                      src={doc.avatar}
                      fallbackSrc="/images/defaults/avatar-male.svg"
                      alt={doc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900 px-3 py-1 text-xs font-mono text-cyan-800 dark:text-cyan-300">
                    {doc.specialty}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors mb-1">
                  {doc.name}
                </h2>
                <div className="text-xs text-cyan-700 dark:text-cyan-400 font-mono mb-1">
                  {doc.role}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {doc.academicRank}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-2 text-xs font-mono">
                {doc.clinicDays && (
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>Jadwal Poli: {doc.clinicDays}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 pt-1">
                  {doc.metrics?.hIndex != null ? (
                    <div className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>
                        H-Index: {doc.metrics.hIndex}
                        {doc.metrics.citations != null ? ` (${doc.metrics.citations} sitasi)` : ""}
                      </span>
                    </div>
                  ) : (
                    <span />
                  )}
                  <span className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Profil</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
