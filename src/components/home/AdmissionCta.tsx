import type { AdmissionContent, SectionHeading, SiteContent } from "@/types";
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function AdmissionCta({
  section,
  admission,
  site,
}: {
  section: SectionHeading;
  admission: AdmissionContent;
  site: SiteContent;
}) {
  const currentIntake =
    admission.intakePeriods.find((p) => {
      const s = p.status.toLowerCase();
      return s === "berlangsung" || s === "dibuka";
    }) ?? admission.intakePeriods[0];

  return (
    /* SECTION 7 (Part 2): Contact Info & Admissions Block */
    <section className="bg-[#e7ede7] dark:bg-[#0e1713] pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-slate-300/80 dark:border-white/15 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Contact Info */}
            <div className={`${currentIntake ? "lg:col-span-6" : "lg:col-span-12"} space-y-4`}>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                {section.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#224203] dark:text-white">
                {section.title}
              </h2>
              <div className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {site.contact.address && (
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#0f480a] dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{site.contact.address}</span>
                  </div>
                )}
                {site.contact.phone && (
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                    <span>Telephone: {site.contact.phone}</span>
                  </div>
                )}
                {site.contact.email && (
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                    <span>Email: {site.contact.email}</span>
                  </div>
                )}
              </div>
              <div className="pt-2">
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 bg-[#0f480a] dark:bg-emerald-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1a6113] dark:hover:bg-emerald-500 transition-colors"
                >
                  <span>Admissions — Pendaftaran PPDS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Current Intake Schedule Card */}
            {currentIntake && (
              <div className="lg:col-span-6 bg-white dark:bg-[#090d16] border border-slate-200 dark:border-white/10 p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#b38714] dark:text-amber-400">
                      Penerimaan PPDS TA {admission.academicYear}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {currentIntake.name}
                    </div>
                  </div>
                  <span className="border border-[#0f480a]/30 dark:border-emerald-500/30 bg-[#e7ede7] dark:bg-emerald-950/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0f480a] dark:text-emerald-300">
                    {currentIntake.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Pendaftaran:</span>
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {currentIntake.registration}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Ujian Seleksi:</span>
                    <span className="text-[#0f480a] dark:text-emerald-400 font-semibold">
                      {currentIntake.selectionDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Mulai Kuliah:</span>
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {currentIntake.commencement}
                    </span>
                  </div>
                </div>

                {admission.fundingOptions.length > 0 && (
                  <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {admission.fundingOptions.map((fund, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle className="h-3.5 w-3.5 text-[#0f480a] dark:text-emerald-400 shrink-0" />
                        <span>{fund.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
