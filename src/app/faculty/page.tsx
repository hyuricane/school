import { getFacultyList } from "@/lib/api";
import Link from "next/link";
import { Calendar, Award, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Konsulen & Pendidik Klinis | PPDS Bedah Saraf FKUI",
  description: "Daftar guru besar, konsulen sub-spesialis, dan dokter pendidik klinis PPDS Ilmu Bedah Saraf FKUI - RSCM.",
};

export default async function FacultyPage() {
  const faculty = await getFacultyList();

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Staf Pengajar & Supervisi Klinis</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Konsulen & Pendidik Klinis
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Tenaga pendidik klinis spesialis bedah saraf yang memegang sertifikasi kolegium, aktif mengajar, membimbing operasi langsung, dan memimpin penelitian bertaraf internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((doc) => (
            <Link
              key={doc.slug}
              href={`/faculty/${doc.slug}`}
              className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-700 text-white font-bold text-base shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                    {doc.name.slice(0, 2)}
                  </div>
                  <span className="rounded-full bg-slate-800 border border-white/10 px-3 py-1 text-xs font-mono text-cyan-300">
                    {doc.specialty}
                  </span>
                </div>

                <h2 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
                  {doc.name}
                </h2>
                <div className="text-xs text-cyan-400 font-medium mb-1">
                  {doc.role}
                </div>
                <div className="text-xs text-slate-400 mb-4">
                  {doc.academicRank}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <span>Jadwal Poli: {doc.clinicDays}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span>H-Index: {doc.hIndex} ({doc.citations} sitasi)</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Profil</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
