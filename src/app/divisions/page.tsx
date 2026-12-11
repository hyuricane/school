"use client";

import { useEffect, useState } from "react";
import { getDivisionsContent } from "@/lib/content";
import Link from "next/link";
import {
  Activity,
  Target,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { DivisionsContent } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Target,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  Cpu,
};

export default function DivisionsPage() {
  const [content, setContent] = useState<DivisionsContent | null>(null);

  useEffect(() => {
    let isMounted = true;
    getDivisionsContent().then((res) => {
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
          {content.items.map((div) => {
            const Icon = iconMap[div.icon] || Activity;
            return (
              <Link
                key={div.id}
                href={`/divisions/detail?id=${encodeURIComponent(div.id)}`}
                className="group relative bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                      /{div.order}
                    </span>
                  </div>

                  <span className="inline-block border border-cyan-600/20 dark:border-cyan-500/20 bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cyan-800 dark:text-cyan-300 mb-2">
                    {div.badge}
                  </span>

                  <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                    {div.title}
                  </h2>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {div.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-2">
                  {div.leadDoctor && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="text-slate-400 dark:text-slate-500">Ketua Divisi: </span>
                      <span className="text-slate-800 dark:text-slate-200 font-medium">
                        {div.leadDoctor}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-cyan-700 dark:text-cyan-400 font-mono font-medium">
                      {div.annualCases || ""}
                    </span>
                    <span className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-400 font-mono text-[11px] font-semibold group-hover:translate-x-1 transition-transform">
                      <span>Detail</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
