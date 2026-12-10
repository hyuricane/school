"use client";

import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { getSiteContent } from "@/lib/content";
import type { SiteContent } from "@/types";
import { ArrowUpRight, Award, Mail, MapPin, Phone, Shield } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const DEFAULT_SITE: SiteContent = {
  brand: {
    departmentName: "Departemen Ilmu Bedah Saraf",
    programName: "Program Studi Spesialis Bedah Saraf",
    shortName: "PPDS Ilmu Bedah Saraf",
    navbarTitle: "BEDAH SARAF",
    navbarSubtitle: "FK USK • RSUDZA",
    institution: "Fakultas Kedokteran Universitas Syiah Kuala",
    hospital: "RSUD dr. Zainoel Abidin",
    description:
      "Program pendidikan dokter spesialis bedah saraf terkemuka yang memadukan pelatihan mikrobedah mutakhir, volume kasus rujukan regional & nasional, dan riset translasi.",
    logo: { light: "", dark: "" },
  },
  accreditation: null,
  contact: {
    secretariat: "Departemen Bedah Saraf FK USK",
    address: "Jl. Tgk. Tanoh Abee, Kopelma Darussalam, Kec. Syiah Kuala, Kota Banda Aceh, Aceh 23111",
    phone: "+62 651 7551843",
    email: "bedahsaraf@fk.usk.ac.id",
    website: "https://fk.usk.ac.id",
  },
  navigation: [
    { label: "Kurikulum", href: "/curriculum" },
    { label: "Divisi", href: "/divisions" },
    { label: "Konsulen", href: "/faculty" },
    { label: "Fasilitas", href: "/facilities" },
    { label: "Riset", href: "/research" },
    { label: "Pendaftaran", href: "/admission", isCta: true },
  ],
};

export function Footer() {
  const [site, setSite] = useState<SiteContent>(DEFAULT_SITE);

  useEffect(() => {
    let mounted = true;
    getSiteContent()
      .then((res) => {
        if (mounted) setSite(res);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const footerLinks = site.navigation.filter((item) => item.href !== "/");

  return (
    <footer className="border-t-4 border-[#ddb533] bg-[#0d1f14] dark:bg-[#060d09] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Brand & Accreditation */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center bg-[#183823] text-[#ddb533] border border-[#ddb533]/40">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white tracking-wide uppercase">
                  {site.brand.shortName}
                </div>
                <div className="text-[11px] text-emerald-200/70">
                  {site.brand.institution}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90 max-w-md">
              {site.brand.description}
            </p>
            {site.accreditation && (
              <div className="inline-flex items-center gap-2 border border-[#ddb533]/40 bg-[#ddb533]/10 px-3 py-1.5 text-xs text-[#f3d46b]">
                <Award className="h-4 w-4 shrink-0" />
                <span>
                  Akreditasi {site.accreditation.rating} ({site.accreditation.body}) • Berlaku hingga{" "}
                  {site.accreditation.validUntil}
                </span>
              </div>
            )}
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-2 border-b border-white/15">
              Tautan Program
            </h3>
            <ul className="space-y-2.5 text-xs">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#ddb533] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-2 border-b border-white/15">
              Alamat & Sekretariat
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300/90">
              {site.contact.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#ddb533] shrink-0 mt-0.5" />
                  <span>{site.contact.address}</span>
                </div>
              )}
              {site.contact.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#ddb533] shrink-0" />
                  <span>{site.contact.phone}</span>
                </div>
              )}
              {site.contact.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#ddb533] shrink-0" />
                  <span>{site.contact.email}</span>
                </div>
              )}
              {site.contact.website && (
                <div className="pt-2">
                  <a
                    href={site.contact.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#ddb533] hover:underline"
                  >
                    <span>Portal {site.brand.institution}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            © 2026 {site.brand.departmentName} — {site.brand.institution} & {site.brand.hospital}.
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
