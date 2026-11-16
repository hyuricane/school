"use client"

import Link from "next/link";
import { Shield, MapPin, Phone, Mail, Award, ArrowUpRight } from "lucide-react";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import type { ProgramConfig } from "@/types";
import { useEffect, useState } from "react";
import { getProgramConfig } from "@/lib/api";

export function Footer() {
  const [config, setConfig] = useState<ProgramConfig>({
    navigation: [],
    program: {
      name: "",
      accreditation: {
        body: "",
        rating: "",
        international: "",
        validUntil: "",
      },
      hospital: "",
      institution: "",
      contact: {
        phone: "",
        email: "",
        website: "",
        address: "",
        secretariat: "",
      },
      description: "",
      shortName: "",
      tagline: ""
    }
  });
  useEffect(() => {
    const fetchConfig = async () => {
      const config = await getProgramConfig();
      setConfig(config);
    };
    fetchConfig();
  }, []);
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Col 1: Brand & Accreditation */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30">
                <Shield className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-slate-900 dark:text-white tracking-wider font-mono">
                {config.program.shortName}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
              {config.program.description}
            </p>
            <div className="inline-flex items-center gap-2 border border-amber-600/30 dark:border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300 font-mono">
              <Award className="h-4 w-4" />
              <span>
                AKREDITASI {config.program.accreditation.rating} ({config.program.accreditation.body}) • BERLAKU HINGGA {config.program.accreditation.validUntil}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              Navigasi Program
            </h3>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/curriculum" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  [01] Kurikulum & 4 Tahap Pelatihan
                </Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  [02] 6 Divisi Sub-Spesialisasi
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  [03] Daftar Konsulen & Pendidik Klinis
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  [04] Microsurgery Wet-Lab & Fasilitas
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  [05] Panduan Seleksi PPDS
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              Sekretariat Program
            </h3>
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <span>{config.program.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span className="font-mono">{config.program.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span className="font-mono">{config.program.contact.email}</span>
              </div>
              <div className="pt-2">
                <a
                  href={config.program.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-cyan-600 dark:text-cyan-400 hover:underline font-mono"
                >
                  <span>Portal FK USK</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-slate-200 dark:border-white/5 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono">
          <p>© 2026 {config.program.shortName} FK USK - RSUD dr. Zainoel Abidin.</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">Theme:</span>
              <ThemeSwitch />
            </div>
            <span>|</span>
            <span>Next.js 16 SSG</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
