import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import type { FacultySummary } from "@/types";

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Prof\.|Dr\.|dr\.|Sp\.BS.*|Subsp\..*|Ph\.D|M\.Kes|M\.Sc|FINPS|FICS)\b/gi, "")
    .replace(/[,()]/g, " ")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function FacultySpotlight({ faculty }: { faculty: FacultySummary[] }) {
  return (
    /* SECTION 6: Para Ahli Departemen (Centered Header + Clean Multi-Column Personnel Grid on #f9f9f9) */
    <section className="bg-[#f9f9f9] dark:bg-[#090d16] py-14 md:py-20 border-b border-slate-200/80 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
            Ahli
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#224203] dark:text-white">
            Para Ahli Departemen
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Staf pengajar dan konsulen bedah saraf FK USK – RSUD dr. Zainoel Abidin yang membimbing
            pendidikan klinis, operasi subspesialis, dan penelitian residen.
          </p>
        </div>

        {/* Personnel Grid - centered portrait cards like Kingster personnel-grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {faculty.map((doc) => (
            <Link
              key={doc.slug}
              href={`/faculty/${doc.slug}`}
              className="group bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 hover:border-[#0f480a] dark:hover:border-emerald-500/60 transition-colors flex flex-col text-center"
            >
              {/* Portrait Placeholder Block */}
              <div className="aspect-[4/4] bg-[#e7ede7] dark:bg-[#0e1713] border-b border-slate-200 dark:border-white/10 flex flex-col items-center justify-center p-4 group-hover:bg-[#dce6dc] dark:group-hover:bg-emerald-950/50 transition-colors">
                <div className="h-16 w-16 flex items-center justify-center bg-[#0f480a] dark:bg-emerald-900 text-[#ddb533] text-lg font-bold tracking-wider border border-[#ddb533]/40">
                  {getInitials(doc.name)}
                </div>
                <span className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#0f480a] dark:text-emerald-400">
                  {doc.specialty}
                </span>
              </div>

              {/* Name & Role */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="text-xs font-bold leading-snug text-slate-900 dark:text-white group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 transition-colors">
                    {doc.name}
                  </h3>
                  <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {doc.role}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  <Award className="h-3 w-3 text-[#c99a1e] dark:text-amber-400" />
                  <span>H-Index {doc.hIndex}</span>
                </div>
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
