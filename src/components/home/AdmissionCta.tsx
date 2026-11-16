import Link from "next/link";
import { ArrowRight, Calendar, GraduationCap, CheckCircle } from "lucide-react";
import type { AdmissionInfo } from "@/types";

export function AdmissionCta({ admission }: { admission: AdmissionInfo }) {
  const currentIntake = admission.intakePeriods[0];

  return (
    <section className="py-16 md:py-24 border-t border-white/5 bg-gradient-to-b from-slate-950 via-[#0B111E] to-[#090D16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/60 p-8 sm:p-12 md:p-16 backdrop-blur-xl shadow-2xl">
          {/* Background decorative glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-950/60 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                <GraduationCap className="h-4 w-4" />
                <span>Penerimaan PPDS Tahun Akademik {admission.academicYear}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Siap Menjadi Ahli Bedah Saraf Masa Depan Indonesia?
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Daftarkan diri Anda untuk mengikuti seleksi masuk Program Studi Spesialis Bedah Saraf FKUI. Akses panduan lengkap persyaratan administrasi, uji psikomotorik wet-lab, dan beasiswa pemerintah.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-xs sm:text-sm font-semibold text-black hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <span>Panduan & Syarat Pendaftaran</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/10 transition-all"
                >
                  <span>Target Logbook Operasi</span>
                </Link>
              </div>
            </div>

            {/* Quick intake card */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-slate-950/80 p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="text-xs font-semibold text-white">
                  {currentIntake.name}
                </div>
                <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
                  {currentIntake.status}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Pendaftaran Online:</span>
                  <span className="text-white font-medium">{currentIntake.registration}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Ujian Seleksi & Wet-Lab:</span>
                  <span className="text-cyan-400 font-medium">{currentIntake.selectionDate}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Awal Perkuliahan:</span>
                  <span className="text-white font-medium">{currentIntake.commencement}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-1">
                <span className="text-[11px] font-semibold text-slate-400">Jalur Pembiayaan:</span>
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <CheckCircle className="h-3 w-3 text-cyan-400 shrink-0" />
                  <span>Beasiswa Dokter Spesialis Kemenkes RI</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <CheckCircle className="h-3 w-3 text-cyan-400 shrink-0" />
                  <span>Beasiswa LPDP Dokter Spesialis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
