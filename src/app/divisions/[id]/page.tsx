import { getDivisions, getDivisionById } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Microscope, FileText } from "lucide-react";

export async function generateStaticParams() {
  const divisions = await getDivisions();
  return divisions.map((div) => ({
    id: div.id,
  }));
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const division = await getDivisionById(id);

  if (!division) {
    notFound();
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/divisions"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Divisi</span>
        </Link>

        {/* Division Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 font-mono text-base font-bold text-cyan-400">
              {division.order}
            </span>
            <span className="rounded-full bg-cyan-950/80 border border-cyan-500/30 px-3 py-1 text-xs font-semibold text-cyan-300">
              {division.badge}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {division.title}
          </h1>
          <div className="text-sm text-cyan-400 font-medium">
            Ketua Divisi: {division.leadDoctor} • Volume Operasi: {division.annualCases}
          </div>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
            {division.overview}
          </p>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Training Highlights */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-cyan-400" />
              <span>Sorotan Pelatihan Residen</span>
            </h2>
            <ul className="space-y-3">
              {division.residentTrainingHighlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cutting-edge Tech & Facilities */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Microscope className="h-5 w-5 text-cyan-400" />
              <span>Teknologi & Fasilitas Bedah</span>
            </h2>
            <ul className="space-y-3">
              {division.facilities.map((fac, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{fac}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Research Focus */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="h-5 w-5 text-cyan-400" />
            <span>Fokus Riset & Tesis Residen</span>
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {division.researchFocus.map((res, i) => (
              <li key={i} className="rounded-2xl bg-slate-950/60 border border-white/5 p-4 text-xs sm:text-sm text-slate-300">
                {res}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
