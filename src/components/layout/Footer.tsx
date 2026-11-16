import Link from "next/link";
import { Shield, MapPin, Phone, Mail, Award, ArrowUpRight } from "lucide-react";
import type { ProgramConfig } from "@/types";

export function Footer({ config }: { config: ProgramConfig }) {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Col 1: Brand & Accreditation */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Shield className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                {config.program.shortName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              {config.program.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300">
              <Award className="h-4 w-4" />
              <span>
                Akreditasi {config.program.accreditation.rating} ({config.program.accreditation.body}) • Berlaku hingga {config.program.accreditation.validUntil}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigasi Program
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/curriculum" className="hover:text-cyan-400 transition-colors">
                  Kurikulum & 4 Tahap Pelatihan
                </Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-cyan-400 transition-colors">
                  6 Divisi Sub-Spesialisasi
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-cyan-400 transition-colors">
                  Daftar Konsulen & Pendidik Klinis
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-cyan-400 transition-colors">
                  Microsurgery Wet-Lab & Fasilitas
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-cyan-400 transition-colors">
                  Panduan Seleksi PPDS
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Sekretariat Program
            </h3>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{config.program.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>{config.program.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>{config.program.contact.email}</span>
              </div>
              <div className="pt-2">
                <a
                  href={config.program.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline"
                >
                  <span>Portal Departemen FKUI</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/5 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} {config.program.shortName} FKUI - RSUPN Dr. Cipto Mangunkusumo. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Next.js 16 SSG Architecture</span>
            <span>•</span>
            <span>Static JSON Data APIs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
