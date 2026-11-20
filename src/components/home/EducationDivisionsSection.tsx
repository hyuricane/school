import Link from "next/link";
import { ArrowRight, GraduationCap, ChevronRight } from "lucide-react";
import type { CurriculumStage, DivisionSummary } from "@/types";

export function EducationDivisionsSection({
  stages,
  divisions,
}: {
  stages: CurriculumStage[];
  divisions: DivisionSummary[];
}) {
  return (
    /* SECTION 4: Program Pendidikan dan Pelatihan & Daftar Divisi (50/50 Split on White) */
    <section className="bg-white dark:bg-[#090d16] py-14 md:py-20 border-b border-slate-200/80 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column (5 cols): Overview + 4 Stages Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                Pendidikan Spesialis
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-[#224203] dark:text-white">
                Program Pendidikan dan Pelatihan
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Program pendidikan kami telah terakreditasi <strong>Unggul</strong> oleh LAM-PTKes
                serta memberikan pengalaman klinis bertahap, simulasi mikrobedah, dan pendampingan
                penelitian yang komprehensif selama 5 tahun (10 semester).
              </p>
            </div>

            {/* Compact 4-Stage Roadmap */}
            <div className="border border-slate-200 dark:border-white/10 divide-y divide-slate-200 dark:divide-white/10 bg-[#f9f9f9] dark:bg-slate-950/60">
              {stages.map((stage) => (
                <div key={stage.id} className="p-4 flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#0f480a] text-[#ddb533] text-xs font-mono font-bold">
                    {stage.stage}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {stage.name}
                      </span>
                      <span className="text-[11px] font-mono text-[#0f480a] dark:text-emerald-400">
                        ({stage.semesters})
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {stage.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f480a] dark:text-emerald-400 hover:underline"
            >
              <span>Lihat Silabus & Target Logbook Lengkap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Column (7 cols): Program Titles + Clean Directory of Divisions (Reference Style) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Program Pendidikan Links */}
            <div className="border border-slate-200 dark:border-white/10 divide-y divide-slate-200 dark:divide-white/10">
              <Link
                href="/curriculum"
                className="group flex items-center justify-between p-5 bg-[#f9f9f9] dark:bg-slate-900/50 hover:bg-[#e7ede7] dark:hover:bg-emerald-950/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0f480a] dark:text-emerald-300">
                      Pendidikan Dokter Spesialis Bedah Saraf (PPDS)
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Kurikulum 10 Semester Berbasis Kompetensi — Gelar Sp.BS
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 shrink-0" />
              </Link>

              <Link
                href="/facilities"
                className="group flex items-center justify-between p-5 bg-[#f9f9f9] dark:bg-slate-900/50 hover:bg-[#e7ede7] dark:hover:bg-emerald-950/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0f480a] dark:text-emerald-300">
                      Pelatihan Mikrobedah & Simulasi Wet-Lab
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      Anastomosis Mikrovaskular, Cadaveric Dissection & Neuroendoskopi
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 shrink-0" />
              </Link>
            </div>

            {/* Divisions List (matching reference vertical directory of Divisi) */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Divisi Sub-Spesialisasi ({divisions.length})
                </span>
                <Link
                  href="/divisions"
                  className="text-xs font-semibold text-[#0f480a] dark:text-emerald-400 hover:underline"
                >
                  Semua Divisi →
                </Link>
              </div>

              <div className="border-t border-slate-200 dark:border-white/10 divide-y divide-slate-200 dark:divide-white/10">
                {divisions.map((div) => (
                  <Link
                    key={div.id}
                    href={`/divisions/${div.id}`}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 px-2 hover:bg-[#e7ede7]/50 dark:hover:bg-emerald-950/30 transition-colors"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#0f480a] dark:text-emerald-300 group-hover:underline">
                        {div.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        Ketua: {div.leadDoctor} • {div.annualCases}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 shrink-0">
                      <span>Detail</span>
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
