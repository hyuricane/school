"use client";

import { useEffect, useState } from "react";
import { getCurriculumStages } from "@/lib/api";
import { CheckCircle2, Hospital, Layers, Award } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { CurriculumStage } from "@/types";

export default function CurriculumPage() {
  const [stages, setStages] = useState<CurriculumStage[] | null>(null);

  useEffect(() => {
    let isMounted = true;
    getCurriculumStages().then((res) => {
      if (isMounted) setStages(res);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!stages) {
    return <LoadingState endpoint="/api/v1/curriculum/stages.json" />;
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
            <Layers className="h-3.5 w-3.5" />
            <span>Kurikulum Pendidikan Spesialis (5 Tahun / 10 Semester)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            Tahapan Pendidikan Berbasis Kompetensi Bedah Saraf
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Kurikulum terstruktur mengacu pada standar Kolegium Bedah Saraf Indonesia dan World Federation of Neurosurgical Societies (WFNS), membimbing residen dari penguasaan neurotrauma dasar hingga mikrobedah tersier dan kepemimpinan klinis.
          </p>
        </div>

        {/* Detailed Stages List - sharp technical blocks */}
        <div className="space-y-6">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md shadow-xs dark:shadow-none"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 dark:border-white/10 gap-4">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 font-mono text-xl font-bold text-cyan-700 dark:text-cyan-400">
                    {stage.stage}
                  </span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {stage.name}
                    </h2>
                    <div className="text-xs font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
                      {stage.semesters} • Durasi: {stage.duration}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-950/80 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase">
                    {stage.badge}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Fokus Pembelajaran:
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {stage.focus}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Target Kompetensi Operasi & Prosedural:
                    </h3>
                    <ul className="space-y-2">
                      {stage.competencies.map((comp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 p-5 font-mono">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                      <Hospital className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      <span>Rumah Sakit Rotasi:</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {stage.hospitalRotations.map((hosp, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 bg-cyan-600 dark:bg-cyan-400" />
                          <span>{hosp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-white/5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                      <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <span>Standar Logbook:</span>
                    </div>
                    <div className="text-xs text-cyan-800 dark:text-cyan-300">
                      {stage.logbookTarget}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
