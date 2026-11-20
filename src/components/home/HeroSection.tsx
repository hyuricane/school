import Link from "next/link";
import { ChevronRight, FileText, Award, Building2, CheckCircle2 } from "lucide-react";
import type { ProgramConfig, StatItem } from "@/types";

const MISSIONS = [
  "Membangun harmonisasi antar-pemangku kepentingan akademik dan klinis di lingkungan FK USK dan RSUD dr. Zainoel Abidin.",
  "Mengintegrasikan riset translasi, pendidikan berbasis kompetensi, dan peningkatan mutu layanan bedah saraf tersier.",
  "Mencetak dokter spesialis bedah saraf yang berintelektualitas tinggi, beretika luhur, terampil dalam mikrobedah, dan berdaya saing global.",
  "Menyelenggarakan pelayanan bedah saraf komprehensif yang berorientasi pada keselamatan pasien (patient safety) dan kedokteran berbasis bukti.",
  "Melaksanakan pengabdian kepada masyarakat melalui edukasi pencegahan trauma, stroke, serta kolaborasi jejaring rujukan regional dan nasional.",
];

export function HeroSection({
  config,
  stats,
}: {
  config: ProgramConfig;
  stats: StatItem[];
}) {
  return (
    <>
      {/* SECTION 1: Department Title Band (#e7ede7) */}
      <section className="bg-[#e7ede7] dark:bg-[#0e1713] border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b7612] dark:text-amber-400">
                {config.program.institution}
              </div>
              <h1 className="mt-1 text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-[#224203] dark:text-white">
                DEPARTEMEN ILMU BEDAH SARAF
              </h1>
            </div>
            <div className="inline-flex items-center gap-2 border border-[#0f480a]/25 dark:border-emerald-500/30 bg-white/80 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-[#0f480a] dark:text-emerald-300 self-start sm:self-auto">
              <Award className="h-3.5 w-3.5 text-[#c99a1e] dark:text-amber-400" />
              <span>
                Akreditasi {config.program.accreditation.rating} ({config.program.accreditation.body})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Editorial Intro + Institutional Visual Split (50/50 on #f9f9f9) */}
      <section className="bg-[#f9f9f9] dark:bg-[#090d16] py-12 md:py-16 border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left Column: Editorial Headline + Paragraphs */}
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-[#224203] dark:text-white">
                Sinergi, Unggul, dan Berdampak untuk Kemajuan Ilmu Bedah Saraf Indonesia
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                <p>
                  Ilmu Bedah Saraf merupakan cabang ilmu kedokteran spesialis yang berfokus pada
                  pencegahan, diagnosis, penatalaksanaan bedah, serta rehabilitasi gangguan pada
                  sistem saraf pusat, sistem saraf tepi, tulang belakang, dan pembuluh darah otak.
                  Kompleksitas anatomi dan fisiologi sistem saraf menuntut presisi tinggi,
                  penguasaan teknologi mikrobedah, serta pendekatan klinis yang komprehensif.
                </p>
                <p>
                  Sebagai salah satu pusat pendidikan, penelitian, dan pelayanan bedah saraf
                  unggulan di Sumatera dan Indonesia, Departemen Ilmu Bedah Saraf{" "}
                  <strong>{config.program.institution}</strong> bersama{" "}
                  <strong>{config.program.hospital}</strong> berkomitmen mengembangkan ilmu
                  pengetahuan dan mutu pelayanan melalui tridarma perguruan tinggi.
                </p>
                <p>
                  {config.program.description} Program pendidikan dokter spesialis (PPDS) kami
                  berorientasi pada keunggulan akademik, profesionalisme klinis, simulasi wet-lab
                  mikrobedah berstandar internasional, serta praktik kedokteran berbasis bukti (
                  <em>evidence-based medicine</em>).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 bg-[#0f480a] dark:bg-emerald-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1a6113] dark:hover:bg-emerald-500 transition-colors"
                >
                  <span>Kurikulum & 4 Tahap</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 border border-[#0f480a]/40 dark:border-emerald-500/40 bg-white dark:bg-slate-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f480a] dark:text-emerald-300 hover:bg-[#e7ede7] dark:hover:bg-emerald-950/60 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Panduan Seleksi PPDS</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Institutional Showcase Panel + 4 Stats Grid */}
            <div className="space-y-6">
              {/* Crisp Architectural Feature Banner (equivalent to Department Frontdesk Image) */}
              <div className="border border-slate-200 dark:border-white/10 bg-[#0d1f14] text-white p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)] bg-[size:28px_28px]" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <Building2 className="h-5 w-5 text-[#ddb533]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#f3d46b]">
                        Pusat Pendidikan & Rujukan Tersier
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-white/70">BANDA ACEH</span>
                  </div>

                  <div className="space-y-2 py-2">
                    <div className="text-xl sm:text-2xl font-bold leading-snug text-white">
                      {config.program.name}
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                      {config.program.hospital} • {config.program.institution}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-px bg-white/15 p-px">
                    {stats.map((stat) => (
                      <div key={stat.id} className="bg-[#0d1f14] p-4">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#ddb533] tracking-tight">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-white">
                          {stat.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-emerald-100/65">
                          {stat.subtext}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Visi & Misi (50/50 Split on #e7ede7) */}
      <section className="bg-[#e7ede7] dark:bg-[#0e1713] py-14 md:py-16 border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left: Visi Kami */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                Visi Kami
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-[#224203] dark:text-white">
                Menjadikan Departemen Ilmu Bedah Saraf FK USK – RSUD dr. Zainoel Abidin sebagai
                rumah akademik yang harmonis, unggul dalam layanan, pendidikan, dan penelitian
                bedah saraf di tingkat nasional dan Asia Tenggara.
              </h2>
            </div>

            {/* Right: Misi */}
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                Misi
              </div>
              <ul className="space-y-3">
                {MISSIONS.map((mission, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0f480a] dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
