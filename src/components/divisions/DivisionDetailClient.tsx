"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getDivisionById } from "@/lib/content";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Microscope, FileText } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import type { Division } from "@/types";

export function DivisionDetailClient() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id")?.trim() || "";

  const [state, setState] = useState<{
    id: string;
    division: Division | null;
    error: boolean;
  }>({ id: "", division: null, error: false });

  useEffect(() => {
    if (!id) return;
    let isMounted = true;
    getDivisionById(id)
      .then((res) => {
        if (!isMounted) return;
        setState({ id, division: res, error: !res });
      })
      .catch(() => {
        if (isMounted) setState({ id, division: null, error: true });
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (!id || (state.id === id && state.error)) {
    return (
      <div className="py-24 max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-xl font-mono text-red-500 uppercase">Divisi tidak ditemukan (404)</h2>
        <Link
          href="/divisions"
          className="mt-4 inline-block text-xs font-mono text-cyan-600 dark:text-cyan-400"
        >
          ← Kembali ke Daftar Divisi
        </Link>
      </div>
    );
  }

  if (state.id !== id || !state.division) {
    return <LoadingState />;
  }

  const division = state.division;

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/divisions"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Divisi</span>
        </Link>

        {/* Division Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 font-mono text-base font-bold text-cyan-700 dark:text-cyan-400">
              {division.order}
            </span>
            <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-950/80 px-3 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
              {division.badge}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            {division.title}
          </h1>
          {(division.leadDoctor || division.annualCases) && (
            <div className="text-xs sm:text-sm text-cyan-700 dark:text-cyan-400 font-mono">
              {[
                division.leadDoctor ? `Ketua Divisi: ${division.leadDoctor}` : null,
                division.annualCases ? `Volume Operasi: ${division.annualCases}` : null,
              ]
                .filter(Boolean)
                .join(" • ")}
            </div>
          )}
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
            {division.overview || division.summary}
          </p>
        </div>

        {/* Training Highlights & Facilities */}
        {(division.trainingHighlights.length > 0 || division.facilities.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {division.trainingHighlights.length > 0 && (
              <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                  <CheckCircle2 className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <span>Sorotan Pelatihan Residen</span>
                </h2>
                <ul className="space-y-3">
                  {division.trainingHighlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 bg-cyan-600 dark:bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {division.facilities.length > 0 && (
              <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                  <Microscope className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <span>Teknologi & Fasilitas Bedah</span>
                </h2>
                <ul className="space-y-3">
                  {division.facilities.map((fac, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 bg-cyan-600 dark:bg-cyan-400 mt-1.5 shrink-0" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Research Focus */}
        {division.researchFocus.length > 0 && (
          <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
              <FileText className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              <span>Fokus Riset & Tesis Residen</span>
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {division.researchFocus.map((res, i) => (
                <li
                  key={i}
                  className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 p-4 text-xs text-slate-700 dark:text-slate-300"
                >
                  {res}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
