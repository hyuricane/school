import { getFacultyList, getFacultyBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail, Award, GraduationCap, Calendar, BookOpen, ExternalLink } from "lucide-react";

export async function generateStaticParams() {
  const faculty = await getFacultyList();
  return faculty.map((doc) => ({
    slug: doc.slug,
  }));
}

export default async function FacultyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getFacultyBySlug(slug);

  if (!doc) {
    // If specific detailed JSON file doesn't exist, we fall back to list summary
    const all = await getFacultyList();
    const summary = all.find((d) => d.slug === slug);
    if (!summary) notFound();

    return (
      <div className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/faculty"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Staf Pengajar</span>
          </Link>
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-md space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{summary.name}</h1>
            <div className="text-sm text-cyan-400 font-medium">{summary.role}</div>
            <div className="text-xs text-slate-400">{summary.academicRank}</div>
            <div className="pt-4 border-t border-white/5 text-xs text-slate-300">
              Jadwal Praktek Konsultasi: {summary.clinicDays}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/faculty"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Staf Pengajar</span>
        </Link>

        {/* Doctor Header Profile */}
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 sm:p-10 backdrop-blur-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-600 to-blue-700 text-white font-bold text-2xl shadow-xl shadow-cyan-500/20">
                {doc.name.slice(0, 2)}
              </div>
              <div>
                <span className="rounded-full bg-cyan-950/80 border border-cyan-500/30 px-3 py-0.5 text-xs font-mono text-cyan-300">
                  {doc.specialty}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {doc.name}
                </h1>
                <div className="text-sm text-cyan-400 font-medium">{doc.title}</div>
                <div className="text-xs text-slate-400">{doc.academicRank}</div>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end gap-3 text-xs">
              <div className="rounded-xl bg-slate-950/80 border border-white/10 p-3 text-center sm:text-right">
                <div className="text-xs text-slate-400">Scopus H-Index</div>
                <div className="text-xl font-bold text-cyan-400">{doc.metrics.hIndex}</div>
                <div className="text-[11px] text-slate-400">{doc.metrics.citations} Sitasi</div>
              </div>
            </div>
          </div>

          <div className="text-sm text-slate-300 leading-relaxed">
            {doc.bio}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-cyan-400" />
              <span>{doc.email}</span>
            </div>
            <span>•</span>
            <div>{doc.affiliations.join(" • ")}</div>
          </div>
        </div>

        {/* Education & Clinic Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-cyan-400" />
              <span>Riwayat Pendidikan & Fellowship</span>
            </h2>
            <ul className="space-y-3">
              {doc.education.map((edu, i) => (
                <li key={i} className="text-xs sm:text-sm text-slate-300 border-l-2 border-cyan-500/40 pl-3 py-0.5">
                  <div className="font-semibold text-white">{edu.degree}</div>
                  <div className="text-xs text-slate-400">{edu.institution} ({edu.year})</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Schedule */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-cyan-400" />
              <span>Jadwal Pelayanan Klinis</span>
            </h2>
            <ul className="space-y-3">
              {doc.clinicSchedule.map((sched, i) => (
                <div key={i} className="rounded-2xl bg-slate-950/60 border border-white/5 p-4 text-xs sm:text-sm space-y-1">
                  <div className="font-semibold text-white">{sched.hospital}</div>
                  <div className="text-cyan-400 text-xs font-mono">{sched.days}</div>
                  <div className="text-slate-400 text-xs">{sched.hours}</div>
                </div>
              ))}
            </ul>
          </div>
        </div>

        {/* Publications */}
        {doc.publications && doc.publications.length > 0 && (
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan-400" />
              <span>Publikasi Ilmiah Unggulan</span>
            </h2>
            <div className="space-y-3">
              {doc.publications.map((pub, i) => (
                <div key={i} className="rounded-2xl bg-slate-950/60 border border-white/5 p-4 space-y-1.5">
                  <div className="text-sm font-semibold text-white">{pub.title}</div>
                  <div className="text-xs text-slate-400">
                    <span className="text-cyan-400">{pub.journal}</span> ({pub.year})
                  </div>
                  {pub.doi && (
                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline pt-1"
                    >
                      <span>Lihat Artikel (DOI)</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
