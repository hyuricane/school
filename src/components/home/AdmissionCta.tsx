import Link from "next/link";
import { ArrowRight, Calendar, GraduationCap, CheckCircle } from "lucide-react";
import type { AdmissionInfo } from "@/types";

export function AdmissionCta({ admission }: { admission: AdmissionInfo }) {
  const currentIntake = admission.intakePeriods[0];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-950 dark:to-[#090D16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative border border-cyan-600/30 dark:border-cyan-500/30 bg-white dark:bg-slate-950 p-8 sm:p-12 md:p-16 shadow-lg dark:shadow-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-500/10 dark:bg-cyan-950/60 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
                <GraduationCap className="h-4 w-4 text-cyan-700 dark:text-cyan-400" />
                <span>Penerimaan PPDS TA {admission.academicYear}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase leading-tight">
                Siap Menjadi Ahli Bedah Saraf Masa Depan Indonesia?
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Daftarkan diri Anda untuk mengikuti seleksi masuk Program Studi Spesialis Bedah Saraf FKUI. Akses panduan lengkap persyaratan administrasi, uji psikomotorik wet-lab, dan beasiswa pemerintah.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 border border-cyan-500 bg-cyan-500 px-6 py-3 text-xs font-mono font-bold uppercase tracking-wider text-black hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
                >
                  <span>Panduan & Syarat Pendaftaran</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 border border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-slate-900 px-6 py-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
                >
                  <span>Target Logbook Operasi</span>
                </Link>
              </div>
            </div>

            {/* Quick intake card - sharp technical box */}
            <div className="lg:col-span-5 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#090d16] p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
                <div className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  {currentIntake.name}
                </div>
                <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono text-cyan-800 dark:text-cyan-300 uppercase">
                  {currentIntake.status}
                </span>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Pendaftaran:</span>
                  <span className="text-slate-900 dark:text-white font-medium">{currentIntake.registration}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Ujian Seleksi & Lab:</span>
                  <span className="text-cyan-700 dark:text-cyan-400 font-medium">{currentIntake.selectionDate}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Mulai Kuliah:</span>
                  <span className="text-slate-900 dark:text-white font-medium">{currentIntake.commencement}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-white/5 space-y-1.5 font-mono">
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Jalur Pembiayaan:</span>
                <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle className="h-3 w-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>Beasiswa Dokter Spesialis Kemenkes RI</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle className="h-3 w-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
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
