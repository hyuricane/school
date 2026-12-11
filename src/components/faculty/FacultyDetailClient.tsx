"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getFacultyBySlug } from "@/lib/content";
import Link from "next/link";
import { ArrowLeft, Mail, GraduationCap, Calendar, BookOpen, ExternalLink } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import { ContentImage } from "@/components/ui/ContentImage";
import type { FacultyMember } from "@/types";

export function FacultyDetailClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug")?.trim() || "";

  const [state, setState] = useState<{
    slug: string;
    doc: FacultyMember | null;
    error: boolean;
  }>({ slug: "", doc: null, error: false });

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;
    getFacultyBySlug(slug)
      .then((res) => {
        if (!isMounted) return;
        setState({ slug, doc: res, error: !res });
      })
      .catch(() => {
        if (isMounted) setState({ slug, doc: null, error: true });
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (!slug || (state.slug === slug && state.error)) {
    return (
      <div className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-xl font-mono text-red-500 uppercase">
          Profil Konsulen Tidak Ditemukan (404)
        </h2>
        <Link
          href="/faculty"
          className="mt-4 inline-block text-xs font-mono text-cyan-600 dark:text-cyan-400"
        >
          ← Kembali ke Daftar Konsulen
        </Link>
      </div>
    );
  }

  if (state.slug !== slug || !state.doc) {
    return <LoadingState />;
  }

  const doc = state.doc;
  const hasSchedule = doc.clinicSchedule.length > 0 || Boolean(doc.clinicDays);
  const hasEducation = doc.education.length > 0;

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/faculty"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Staf Pengajar</span>
        </Link>

        {/* Doctor Header Profile */}
        <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 sm:p-10 backdrop-blur-md space-y-6 shadow-xs dark:shadow-none">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-white/10">
            <div className="flex items-center gap-5">
              <div className="h-20 w-20 border border-slate-200 dark:border-white/15 bg-[#e7ede7] dark:bg-slate-900 overflow-hidden shrink-0">
                <ContentImage
                  src={doc.avatar}
                  fallbackSrc="/images/defaults/avatar-male.svg"
                  alt={doc.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-50 dark:bg-cyan-950/80 px-2.5 py-0.5 text-[11px] font-mono text-cyan-800 dark:text-cyan-300 uppercase">
                  {doc.specialty}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1 uppercase">
                  {doc.name}
                </h1>
                <div className="text-xs sm:text-sm text-cyan-700 dark:text-cyan-400 font-mono">
                  {doc.role}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{doc.academicRank}</div>
              </div>
            </div>

            {doc.metrics?.hIndex != null && (
              <div className="flex sm:flex-col items-center sm:items-end gap-3 text-xs font-mono">
                <div className="border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950 p-3 text-center sm:text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Scopus H-Index
                  </div>
                  <div className="text-xl font-bold text-cyan-700 dark:text-cyan-400">
                    {doc.metrics.hIndex}
                  </div>
                  {doc.metrics.citations != null && (
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      {doc.metrics.citations} Sitasi
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {doc.bio && (
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {doc.bio}
            </div>
          )}

          {(doc.email || doc.affiliations.length > 0) && (
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
              {doc.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>{doc.email}</span>
                </div>
              )}
              {doc.email && doc.affiliations.length > 0 && <span>|</span>}
              {doc.affiliations.length > 0 && <div>{doc.affiliations.join(" • ")}</div>}
            </div>
          )}
        </div>

        {/* Education & Clinic Schedule Grid */}
        {(hasEducation || hasSchedule) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hasEducation && (
              <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                  <GraduationCap className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <span>Riwayat Pendidikan & Fellowship</span>
                </h2>
                <ul className="space-y-3 font-mono">
                  {doc.education.map((edu, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-700 dark:text-slate-300 border-l-2 border-cyan-500/40 pl-3 py-0.5"
                    >
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {edu.degree}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {edu.institution} ({edu.year})
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasSchedule && (
              <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
                  <Calendar className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <span>Jadwal Pelayanan Klinis</span>
                </h2>
                <div className="space-y-3 font-mono">
                  {doc.clinicSchedule.length > 0 ? (
                    doc.clinicSchedule.map((sched, i) => (
                      <div
                        key={i}
                        className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 p-4 text-xs space-y-1"
                      >
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {sched.hospital}
                        </div>
                        <div className="text-cyan-700 dark:text-cyan-400 font-mono">
                          {sched.days}
                        </div>
                        <div className="text-slate-500 dark:text-slate-400">{sched.hours}</div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 p-4 text-xs space-y-1">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {doc.affiliations[0] || "Poliklinik Bedah Saraf"}
                      </div>
                      <div className="text-cyan-700 dark:text-cyan-400 font-mono">
                        {doc.clinicDays}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Publications */}
        {doc.publications.length > 0 && (
          <div className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 p-6 md:p-8 backdrop-blur-md space-y-4 shadow-xs dark:shadow-none">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider font-mono">
              <BookOpen className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
              <span>Publikasi Ilmiah Unggulan</span>
            </h2>
            <div className="space-y-3">
              {doc.publications.map((pub, i) => (
                <div
                  key={i}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/5 p-4 space-y-1.5 font-mono"
                >
                  <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {pub.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-cyan-700 dark:text-cyan-400">{pub.journal}</span> (
                    {pub.year})
                  </div>
                  {pub.doi && (
                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-700 dark:text-cyan-400 hover:underline pt-1"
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
