import type { DivisionSummary } from "@/types";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Cpu,
  HeartHandshake,
  ShieldCheck,
  Target,
} from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Target,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  Cpu,
};

export function DivisionsGrid({ divisions }: { divisions: DivisionSummary[] }) {
  if (divisions.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 border-b border-slate-200 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider mb-3">
              Keunggulan Sub-Spesialisasi
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              {divisions.length} Divisi Pelatihan Klinis Terdepan
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Residen mendapatkan eksposur langsung pada seluruh spektrum bedah saraf modern, dipandu oleh konsulen spesialis terkemuka di rumah sakit rujukan nasional.
            </p>
          </div>
          <Link
            href="/divisions"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Eksplorasi Seluruh Divisi</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 6 Divisions Grid - sharp technical border grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-white/10 p-px">
          {divisions.map((div) => {
            const Icon = iconMap[div.icon] || Activity;
            return (
              <div
                key={div.id}
                className="group relative bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                      /{div.order}
                    </span>
                  </div>

                  <span className="inline-block border border-cyan-600/20 dark:border-cyan-500/20 bg-cyan-50 dark:bg-cyan-950/60 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cyan-800 dark:text-cyan-300 mb-2">
                    {div.badge}
                  </span>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
                    {div.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {div.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-2">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="text-slate-400 dark:text-slate-500">Ketua Divisi: </span>
                    <span className="text-slate-800 dark:text-slate-200 font-medium">{div.leadDoctor}</span>
                  </div>
                  <div className="text-[11px] text-cyan-700 dark:text-cyan-400 font-mono font-medium">
                    {div.annualCases}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
