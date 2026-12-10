"use client";

import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { getProgramConfig } from "@/lib/api";
import type { ProgramConfig } from "@/types";
import { ArrowUpRight, Award, Mail, MapPin, Phone, Shield } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Footer() {
  const [config, setConfig] = useState<ProgramConfig>({
    navigation: [],
    program: {
      name: "Program Studi Spesialis Bedah Saraf",
      accreditation: {
        body: "LAM-PTKes",
        rating: "Unggul",
        international: "WFME Recognition Status",
        validUntil: "2029",
      },
      hospital: "RSUD dr. Zainoel Abidin",
      institution: "Fakultas Kedokteran Universitas Syiah Kuala",
      contact: {
        phone: "+62 651 7551843",
        email: "bedahsaraf@fk.usk.ac.id",
        website: "https://fk.usk.ac.id",
        address: "Jl. Tgk. Tanoh Abee, Kopelma Darussalam, Kec. Syiah Kuala, Kota Banda Aceh, Aceh 23111",
        secretariat: "Departemen Bedah Saraf FK USK",
      },
      logoImage: {
        dark: "",
        light: "",
      },
      description:
        "Program pendidikan dokter spesialis bedah saraf terkemuka yang memadukan pelatihan mikrobedah mutakhir, volume kasus rujukan regional & nasional, dan riset translasi.",
      shortName: "PPDS Ilmu Bedah Saraf",
      tagline: "",
    },
  });

  useEffect(() => {
    let mounted = true;
    getProgramConfig()
      .then((res) => {
        if (mounted) setConfig(res);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <footer className="border-t-4 border-[#ddb533] bg-[#0d1f14] dark:bg-[#060d09] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Alamat & Brand */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center bg-[#183823] text-[#ddb533] border border-[#ddb533]/40">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white tracking-wide uppercase">
                  {config.program.shortName}
                </div>
                <div className="text-[11px] text-emerald-200/70">
                  {config.program.institution}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90 max-w-md">
              {config.program.description}
            </p>
            {config.program.accreditation && (
              <div className="inline-flex items-center gap-2 border border-[#ddb533]/40 bg-[#ddb533]/10 px-3 py-1.5 text-xs text-[#f3d46b]">
                <Award className="h-4 w-4 shrink-0" />
                <span>
                  Akreditasi {config.program.accreditation.rating} ({config.program.accreditation.body}) • Berlaku hingga{" "}
                  {config.program.accreditation.validUntil}
                </span>
              </div>
            )}
          </div>

          {/* Col 2: Tautan / Navigasi */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-2 border-b border-white/15">
              Tautan Program
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/curriculum" className="hover:text-[#ddb533] transition-colors">
                  Kurikulum & Tahap Pelatihan
                </Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-[#ddb533] transition-colors">
                  Divisi Sub-Spesialisasi
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-[#ddb533] transition-colors">
                  Para Ahli & Konsulen
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#ddb533] transition-colors">
                  Fasilitas & Microsurgery Wet-Lab
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#ddb533] transition-colors">
                  Riset & Publikasi Ilmiah
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-[#ddb533] transition-colors">
                  Penerimaan PPDS
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Alamat & Kontak */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-2 border-b border-white/15">
              Alamat & Sekretariat
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#ddb533] shrink-0 mt-0.5" />
                <span>{config.program.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#ddb533] shrink-0" />
                <span>{config.program.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#ddb533] shrink-0" />
                <span>{config.program.contact.email}</span>
              </div>
              <div className="pt-2">
                <a
                  href={config.program.contact.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#ddb533] hover:underline"
                >
                  <span>Portal Fakultas Kedokteran USK</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            © 2026 Departemen Ilmu Bedah Saraf — {config.program.institution} & {config.program.hospital}.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400">Theme:</span>
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
