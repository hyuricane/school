import { ContentImage } from "@/components/ui/ContentImage";
import type { HomeContent, SiteContent } from "@/types";
import { Award, CheckCircle2 } from "lucide-react";

export function HeroSection({
  site,
  home,
}: {
  site: SiteContent;
  home: HomeContent;
}) {
  const hasVisualPanel = Boolean(home.intro.image) || home.stats.length > 0;

  return (
    <>
      {/* SECTION 1: Department Title Band */}
      <section className="bg-[#e7ede7] dark:bg-[#0e1713] border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b7612] dark:text-amber-400">
                {home.banner.eyebrow}
              </div>
              <h1 className="mt-1 text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-[#224203] dark:text-white">
                {home.banner.title}
              </h1>
            </div>
            {site.accreditation && (
              <div className="inline-flex items-center gap-2 border border-[#0f480a]/25 dark:border-emerald-500/30 bg-white/80 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-medium text-[#0f480a] dark:text-emerald-300 self-start sm:self-auto">
                <Award className="h-3.5 w-3.5 text-[#c99a1e] dark:text-amber-400" />
                <span>
                  Akreditasi {site.accreditation.rating} ({site.accreditation.body})
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: Editorial Intro + Optional Visual / Stats Split */}
      <section className="bg-[#f9f9f9] dark:bg-[#090d16] py-12 md:py-16 border-b border-slate-200/80 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 gap-10 lg:gap-14 items-start ${
              hasVisualPanel ? "lg:grid-cols-2" : "max-w-4xl"
            }`}
          >
            {/* Editorial Headline + Paragraphs */}
            <div className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-[#224203] dark:text-white">
                {home.intro.headline}
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {home.intro.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Optional Right Column: Institutional Photo + Stats Grid */}
            {hasVisualPanel && (
              <div className="border border-slate-200 dark:border-white/10 bg-[#0d1f14] text-white overflow-hidden">
                {home.intro.image && (
                  <div className="aspect-[16/9] w-full bg-[#0d1f14] border-b border-white/15 overflow-hidden">
                    <ContentImage
                      src={home.intro.image}
                      fallbackSrc="/images/defaults/hero-department.svg"
                      alt={site.brand.programName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {home.stats.length > 0 && (
                  <div className="grid grid-cols-2 gap-px bg-white/15 p-px">
                    {home.stats.map((stat) => (
                      <div key={stat.id} className="bg-[#0d1f14] p-4">
                        <div className="text-2xl sm:text-3xl font-extrabold text-[#ddb533] tracking-tight">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-white">
                          {stat.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-emerald-100/65">
                          {stat.subtext}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: Visi & Misi */}
      {(home.visionMission.vision || home.visionMission.missions.length > 0) && (
        <section className="bg-[#e7ede7] dark:bg-[#0e1713] py-14 md:py-16 border-b border-slate-200/80 dark:border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
              {/* Left: Visi Kami */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                  {home.visionMission.visionLabel}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-[#224203] dark:text-white">
                  {home.visionMission.vision}
                </h2>
              </div>

              {/* Right: Misi */}
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#b38714] dark:text-amber-400">
                  {home.visionMission.missionLabel}
                </div>
                <ul className="space-y-3">
                  {home.visionMission.missions.map((mission, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#0f480a] dark:text-emerald-400 shrink-0 mt-1" />
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
