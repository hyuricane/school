"use client";

import { LoadingState } from "@/components/ui/LoadingState";
import { getAdmissionInfo } from "@/lib/api";
import type { AdmissionInfo } from "@/types";
import { Award, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdmissionPage() {
  const [admission, setAdmission] = useState<AdmissionInfo | null>(null);

  useEffect(() => {
    let isMounted = true;
    getAdmissionInfo().then((res) => {
      if (isMounted) setAdmission(res);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!admission) {
    return <LoadingState endpoint="/api/v1/admission/requirements.json" />;
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Penerimaan Dokter Spesialis (PPDS)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            Panduan Seleksi & Syarat Masuk
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Informasi komprehensif bagi calon peserta didik spesialis (PPDS) Bedah Saraf FK USK - RSUD dr. Zainoel Abidin mengenai kriteria eligibilitas, jadwal intake, tahapan seleksi psikomotorik wet-lab, dan beasiswa.
          </p>
        </div>

        {/* Intake Schedule Cards - sharp panels */}
        {admission.intakePeriods.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {admission.intakePeriods.map((period, i) => (
              <div
                key={i}
                className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 font-mono shadow-xs dark:shadow-none"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white uppercase">
                    <Calendar className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    <span>{period.name}</span>
                  </div>
                  <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs text-cyan-800 dark:text-cyan-300 uppercase">
                    {period.status}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400">Pendaftaran Online:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{period.registration}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400">Jadwal Ujian & Seleksi:</span>
                    <span className="font-semibold text-cyan-700 dark:text-cyan-400">{period.selectionDate}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-500 dark:text-slate-400">Mulai Perkuliahan:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{period.commencement}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5 Selection Stages (Bento inspired by ai-coe numbered style) */}
        {admission.selectionStages.length > 0 && (
          <div className="space-y-6">
            {admission.selectionStages.length > 1 && (
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white uppercase font-mono">
                {admission.selectionStages.length} Tahapan Alur Seleksi Penerimaan
              </h2>
            )}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-slate-200 dark:bg-white/10 p-px">
              {admission.selectionStages.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-white dark:bg-[#090d16] p-5 space-y-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 font-mono text-sm font-bold text-cyan-700 dark:text-cyan-400">
                    {stage.step}
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white leading-tight uppercase font-mono">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {stage.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prerequisites Checklist */}
        {admission.requirements.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white uppercase font-mono">
              Persyaratan & Kelengkapan Berkas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {admission.requirements.map((req, i) => (
                <div
                  key={i}
                  className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono">
                      {req.category}
                    </h3>
                    <span className="border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-950 px-2 py-0.5 text-[10px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                      {req.badge}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {req.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scholarships & Funding */}
        {admission.fundingOptions.length > 0 && (
          <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-10 backdrop-blur-md space-y-6 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase font-mono">
                  Opsi Beasiswa & Pembiayaan Pendidikan
                </h2>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Peluang beasiswa penuh untuk dokter spesialis
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {admission.fundingOptions.map((fund, i) => (
                <div
                  key={i}
                  className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 p-5 space-y-2 font-mono"
                >
                  <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
                    {fund.type}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    {fund.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {fund.coverage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
