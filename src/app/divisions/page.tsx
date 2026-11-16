import { getDivisions } from "@/lib/api";
import Link from "next/link";
import {
  Activity,
  Target,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  Cpu,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Target,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  Cpu,
};

export const metadata = {
  title: "Divisi Sub-Spesialisasi | PPDS Bedah Saraf FKUI",
  description: "6 Divisi Sub-Spesialisasi Pelatihan Bedah Saraf FKUI - RSUPN Dr. Cipto Mangunkusumo.",
};

export default async function DivisionsPage() {
  const divisions = await getDivisions();

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <span>Pusat Unggulan Sub-Spesialisasi</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            6 Divisi Sub-Spesialis Bedah Saraf
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Menyediakan keunggulan klinis dan pelatihan bedah tersier dengan volume operasi tertinggi di Indonesia, diperkuat oleh peralatan navigasi bedah, endoskopi, dan teknik mikrobedah mutakhir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisions.map((div) => {
            const Icon = iconMap[div.icon] || Activity;
            return (
              <Link
                key={div.id}
                href={`/divisions/${div.id}`}
                className="group relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {div.order}
                    </span>
                  </div>

                  <span className="inline-block rounded-full bg-cyan-950/60 border border-cyan-500/20 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300 mb-2">
                    {div.badge}
                  </span>

                  <h2 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {div.title}
                  </h2>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {div.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="text-xs text-slate-400">
                    <span className="text-slate-500">Ketua Divisi: </span>
                    <span className="text-slate-200 font-medium">{div.leadDoctor}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-cyan-400 font-mono">{div.annualCases}</span>
                    <span className="inline-flex items-center gap-1 text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                      <span>Detail</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
