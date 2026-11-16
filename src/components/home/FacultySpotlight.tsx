import Link from "next/link";
import { Calendar, ArrowRight, Award } from "lucide-react";
import type { FacultySummary } from "@/types";

export function FacultySpotlight({ faculty }: { faculty: FacultySummary[] }) {
  return (
    <section className="py-16 md:py-24 border-b border-slate-200 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider mb-3">
              Staf Pendidik & Konsulen
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              Dewan Konsulen & Pendidik Klinis
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Dipimpin oleh guru besar dan dokter spesialis bedah saraf berkualifikasi internasional yang aktif membimbing residen dalam operasi langsung dan riset klinis.
            </p>
          </div>
          <Link
            href="/faculty"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Lihat Seluruh Konsulen</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 6 Faculty Grid - sharp cells */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-white/10 p-px">
          {faculty.map((doc) => (
            <div
              key={doc.slug}
              className="bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono font-bold text-sm">
                    {doc.name.slice(0, 2)}
                  </div>
                  <span className="border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900 px-2.5 py-0.5 text-[11px] font-mono text-cyan-800 dark:text-cyan-300">
                    {doc.specialty}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {doc.name}
                </h3>
                <div className="text-xs text-cyan-700 dark:text-cyan-400 font-mono mb-1">
                  {doc.role}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {doc.academicRank}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>Jadwal: {doc.clinicDays}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Award className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Scopus H-Index: {doc.hIndex} ({doc.citations} sitasi)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
