import { ContentImage } from "@/components/ui/ContentImage";
import type { Facility } from "@/types";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function FacilitiesPreview({ facilities }: { facilities: Facility[] }) {
  if (facilities.length === 0) {
    return null
  }

  return (
    /* SECTION 7 (Part 1): Infrastruktur & Dampak (Centered Header + 3-Column Grid on #e7ede7) */
    <section className="bg-[#e7ede7] dark:bg-[#0e1713] pt-14 pb-12 md:pt-20 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
            Infrastruktur & Dampak
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#224203] dark:text-white">
            Fasilitas Pelatihan & Jejaring Layanan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Dukungan fasilitas laboratorium mikrobedah, kamar operasi hibrida, dan jejaring rumah
            sakit pendidikan untuk pengabdian serta pelayanan bedah saraf di Aceh.
          </p>
        </div>

        {/* 3-Column Facility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="bg-white dark:bg-[#090d16] border border-slate-200/90 dark:border-white/10 flex flex-col justify-between hover:border-[#0f480a] dark:hover:border-emerald-500/60 transition-colors"
            >
              <div>
                <div className="aspect-[16/9] w-full bg-[#0d1f14] border-b border-slate-200 dark:border-white/10 overflow-hidden">
                  <ContentImage
                    src={fac.image}
                    fallbackSrc="/images/defaults/facility-lab.svg"
                    alt={fac.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#b38714] dark:text-amber-400 mb-2">
                    {fac.location}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {fac.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-white/10 space-y-2">
                {fac.features.slice(0, 3).map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <Check className="h-3.5 w-3.5 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
                <div className="pt-2">
                  <Link
                    href="/facilities"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f480a] dark:text-emerald-400 hover:underline"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
