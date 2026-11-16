import Link from "next/link";
import { ChevronRight, FileText, Sparkles } from "lucide-react";
import type { ProgramConfig, StatItem } from "@/types";

export function HeroSection({
  config,
  stats,
}: {
  config: ProgramConfig;
  stats: StatItem[];
}) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-200 dark:border-white/10">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          {/* Badge Pill - sharp */}
          <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 shadow-xs backdrop-blur-md uppercase tracking-wider">
            <Sparkles className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
            <span>AKREDITASI {config.program.accreditation.rating} ({config.program.accreditation.body})</span>
            <span className="text-cyan-600 dark:text-cyan-500">|</span>
            <span>{config.program.hospital}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl md:leading-[1.1] uppercase">
            Membentuk Spesialis Bedah Saraf Berkualitas Global dengan{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 dark:from-cyan-400 dark:via-sky-300 dark:to-blue-500 bg-clip-text text-transparent">
              Presisi & Keunggulan Klinis
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {config.program.description} Mengintegrasikan 5 tahun kurikulum terstruktur, 6 divisi sub-spesialisasi, simulasi wet-lab mikrobedah berstandar internasional, dan jejaring rujukan tersier nasional.
          </p>

          {/* Action Buttons - sharp edges */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 border border-cyan-500 bg-cyan-500 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-black hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
            >
              <span>Jelajahi 4 Tahap Kurikulum</span>
              <ChevronRight className="h-4 w-4" />
            </Link>

            <Link
              href="/admission"
              className="inline-flex items-center gap-2 border border-slate-300 dark:border-white/20 bg-white dark:bg-slate-900/80 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/40 transition-all shadow-xs"
            >
              <FileText className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>Panduan Seleksi PPDS</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid - sharp grid cells */}
        <div className="mt-16 grid grid-cols-2 gap-px bg-slate-200 dark:bg-white/10 p-px lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white dark:bg-[#090d16] p-6 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
            >
              <div className="text-3xl font-black text-cyan-600 dark:text-cyan-400 font-mono tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {stat.label}
              </div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
