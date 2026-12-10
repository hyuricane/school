import type { CurriculumStage } from "@/types";
import { ArrowRight, CheckCircle2, Hospital } from "lucide-react";
import Link from "next/link";

export function StagesBentoGrid({ stages }: { stages: CurriculumStage[] }) {
  if (stages.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-slate-950/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider mb-3">
              Kurikulum Progresif 5 Tahun
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
              4 Tahapan Pendidikan Spesialis Bedah Saraf
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Struktur modular berbasis kompetensi (Competency-Based Medical Education) yang mengasah keterampilan bedah dari emergensi dasar hingga mikrobedah tersier dan kepemimpinan klinis.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Lihat Silabus & Logbook Lengkap</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Stages Grid - sharp rectangular technical panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 dark:bg-white/10 p-px">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="bg-white dark:bg-[#090d16] p-6 md:p-8 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Header with Stage Number & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 font-mono text-base font-bold text-cyan-700 dark:text-cyan-400">
                      {stage.stage}
                    </span>
                    <div>
                      <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                        {stage.semesters} ({stage.duration})
                      </span>
                      <div className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
                        {stage.badge}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title & Focus */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {stage.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {stage.focus}
                </p>

                {/* Competencies List */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Target Kompetensi Inti:
                  </span>
                  <ul className="space-y-1.5">
                    {stage.competencies.map((comp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Hospital Rotations & Logbook Badge */}
              <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Hospital className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>{stage.hospitalRotations.join(" • ")}</span>
                </div>
                <span className="border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 text-[11px] text-slate-800 dark:text-cyan-300 font-mono">
                  {stage.logbookTarget}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
