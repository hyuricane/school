import Link from "next/link";
import { CheckCircle2, Hospital, ArrowRight } from "lucide-react";
import type { CurriculumStage } from "@/types";

export function StagesBentoGrid({ stages }: { stages: CurriculumStage[] }) {
  return (
    <section className="py-16 md:py-24 border-t border-white/5 bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3 py-1 text-xs font-semibold text-cyan-300 mb-3">
              Kurikulum Progresif 5 Tahun
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              4 Tahapan Pendidikan Spesialis Bedah Saraf
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
              Struktur modular berbasis kompetensi (Competency-Based Medical Education) yang mengasah keterampilan bedah dari emergensi dasar hingga mikrobedah tersier dan kepemimpinan klinis.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Lihat Silabus & Logbook Lengkap</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="relative rounded-3xl border border-white/10 bg-slate-900/70 p-6 md:p-8 backdrop-blur-md glass-card-hover flex flex-col justify-between"
            >
              <div>
                {/* Header with Stage Number & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 font-mono text-lg font-bold text-cyan-400">
                      {stage.stage}
                    </span>
                    <div>
                      <span className="text-xs font-mono uppercase text-slate-400">
                        {stage.semesters} ({stage.duration})
                      </span>
                      <div className="text-xs font-medium text-cyan-400">
                        {stage.badge}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title & Focus */}
                <h3 className="text-lg font-bold text-white mb-2">
                  {stage.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {stage.focus}
                </p>

                {/* Competencies List */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Target Kompetensi Inti:
                  </span>
                  <ul className="space-y-1.5">
                    {stage.competencies.map((comp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Hospital Rotations & Logbook Badge */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Hospital className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <span>{stage.hospitalRotations.join(" • ")}</span>
                </div>
                <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300 border border-white/5">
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
