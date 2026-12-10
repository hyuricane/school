import { ContentImage } from "@/components/ui/ContentImage";
import type { Publication } from "@/types";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";

export function ResearchSection({ publications }: { publications: Publication[] }) {
  const featured = publications.slice(0, 3);

  if (featured.length === 0) {
    return null
  }

  return (
    /* SECTION 5: Riset dan Inovasi (Centered Header + 3-Column Card Grid on #e7ede7) */
    <section className="bg-[#e7ede7] dark:bg-[#0e1713] py-14 md:py-20 border-b border-slate-200/80 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
            Kontribusi Ilmiah
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#224203] dark:text-white">
            Riset dan Inovasi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Publikasi internasional bereputasi dan inovasi klinis dari staf pengajar serta residen
            Departemen Ilmu Bedah Saraf FK USK.
          </p>
        </div>

        {/* 3-Column Academic Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((pub) => (
            <article
              key={pub.id}
              className="bg-white dark:bg-[#090d16] border border-slate-200/90 dark:border-white/10 flex flex-col justify-between hover:border-[#0f480a] dark:hover:border-emerald-500/60 transition-colors"
            >
              <div>
                <div className="w-full bg-[#102617] border-b border-slate-200 dark:border-white/10 overflow-hidden relative">
                  {pub.image && (
                    <ContentImage
                      src={pub.image}
                      fallbackSrc="/images/defaults/research-cover.svg"
                      alt={pub.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#0d1f14]/90 border border-[#ddb533]/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#f3d46b]">
                    <BookOpen className="h-3 w-3" />
                    <span>{pub.indexing}</span>
                  </div>
                  <span className="absolute top-3 right-3 bg-[#0d1f14]/90 px-2 py-1 text-[11px] font-mono text-white">
                    {pub.year}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0f480a] dark:text-emerald-400">
                    {pub.journal} • {pub.division}
                  </div>
                  <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {pub.abstract}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400 truncate max-w-[65%]">
                  {pub.authors[0]} et al.
                </span>
                <a
                  href={pub.doi}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0f480a] dark:text-emerald-400 hover:underline shrink-0"
                >
                  <span>Read More</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 border border-[#0f480a] bg-[#0f480a] dark:border-emerald-600 dark:bg-emerald-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1a6113] dark:hover:bg-emerald-500 transition-colors"
          >
            <span>Lihat Semua Publikasi & Riset</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
