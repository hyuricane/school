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
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-cyan-500/15 via-blue-600/10 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          {/* Badge Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold text-cyan-300 shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{config.program.accreditation.rating} ({config.program.accreditation.body})</span>
            <span className="text-cyan-600">•</span>
            <span>{config.program.hospital}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-tight">
            Membentuk Dokter Spesialis Bedah Saraf Berkualitas Global dengan{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
              Presisi & Keunggulan Klinis
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {config.program.description} Mengintegrasikan 5 tahun kurikulum terstruktur, 6 divisi sub-spesialisasi, simulasi wet-lab mikrobedah berstandar internasional, dan jejaring rujukan tersier nasional.
          </p>

          {/* Action Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all hover:scale-[1.02]"
            >
              <span>Jelajahi 4 Tahap Kurikulum</span>
              <ChevronRight className="h-4 w-4" />
            </Link>

            <Link
              href="/admission"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md transition-all"
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              <span>Panduan Seleksi PPDS</span>
            </Link>
          </div>
        </div>

        {/* Stats Ribbon (ai-coe inspired proof-points) */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-sm hover:border-cyan-500/40 transition-colors"
            >
              <div className="text-3xl font-black text-cyan-400 tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
