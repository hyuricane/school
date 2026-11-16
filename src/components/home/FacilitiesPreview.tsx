import Link from "next/link";
import { Microscope, ArrowRight, Check } from "lucide-react";
import type { Facility } from "@/types";

export function FacilitiesPreview({ facilities }: { facilities: Facility[] }) {
  return (
    <section className="py-16 md:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-slate-950/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider mb-3">
              Fasilitas & Infrastruktur
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              Pusat Pelatihan Mikrobedah & Laboratorium Simulasi
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Fasilitas wet-lab berstandar internasional, suite MRI intraoperatif bergerak 3-Tesla, dan jejaring rotasi 4 rumah sakit rujukan utama di Jakarta.
            </p>
          </div>
          <Link
            href="/facilities"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Detail Semua Fasilitas</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Facilities Grid - sharp technical cells */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-white/10 p-px">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 mb-4">
                  <Microscope className="h-5 w-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {fac.name}
                </h3>
                <div className="text-xs font-mono text-cyan-700 dark:text-cyan-400 mb-3">
                  {fac.location}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {fac.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-1.5 font-mono">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Fitur Utama:
                </span>
                {fac.features.slice(0, 3).map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
