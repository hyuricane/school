import { ContentImage } from "@/components/ui/ContentImage";
import type { FacultyMember, SectionHeading } from "@/types";
import { ArrowRight, Award } from "lucide-react";
import Link from "next/link";

export function FacultySpotlight({
  section,
  faculty,
}: {
  section: SectionHeading;
  faculty: FacultyMember[];
}) {
  if (faculty.length === 0) {
    return null;
  }

  return (
    /* SECTION 6: Para Ahli Departemen */
    <section className="bg-[#f9f9f9] dark:bg-[#090d16] py-14 md:py-20 border-b border-slate-200/80 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
            {section.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#224203] dark:text-white">
            {section.title}
          </h2>
          {section.description && (
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {section.description}
            </p>
          )}
        </div>

        {/* Personnel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {faculty.map((doc) => (
            <Link
              key={doc.slug}
              href={`/faculty/detail?slug=${encodeURIComponent(doc.slug)}`}
              className="group bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-[#0f480a] dark:hover:border-emerald-500/60 transition-colors flex flex-col text-center"
            >
              {/* Avatar Portrait */}
              <div className="aspect-square bg-[#e7ede7] dark:bg-[#0e1713] border-b border-slate-200 dark:border-white/10 overflow-hidden relative">
                <ContentImage
                  src={doc.avatar}
                  fallbackSrc="/images/defaults/avatar-male.svg"
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Name & Role */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#0f480a] dark:text-emerald-400 mb-1">
                    {doc.specialty}
                  </span>
                  <h3 className="text-xs font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 transition-colors">
                    {doc.name}
                  </h3>
                  <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {doc.role}
                  </div>
                </div>

                {doc.metrics?.hIndex != null && (
                  <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    <Award className="h-3 w-3 text-[#c99a1e] dark:text-amber-400" />
                    <span>H-Index {doc.metrics.hIndex}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/faculty"
            className="inline-flex items-center gap-2 border border-[#0f480a] dark:border-emerald-500/50 bg-white dark:bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f480a] dark:text-emerald-300 hover:bg-[#0f480a] hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-colors"
          >
            <span>Lihat Seluruh Staf & Jadwal Klinik</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
