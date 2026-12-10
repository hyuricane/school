"use client";

import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { getSiteContent } from "@/lib/content";
import type { SiteContent } from "@/types";
import { ChevronRight, Menu, Shield, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";

const DEFAULT_SITE: SiteContent = {
  brand: {
    departmentName: "Departemen Ilmu Bedah Saraf",
    programName: "Program Studi Spesialis Bedah Saraf",
    shortName: "PPDS Ilmu Bedah Saraf",
    navbarTitle: "BEDAH SARAF",
    navbarSubtitle: "FK USK • RSUDZA",
    institution: "Fakultas Kedokteran Universitas Syiah Kuala",
    hospital: "RSUD dr. Zainoel Abidin",
    description: "",
    logo: {
      light: "/images/logo-light.webp",
      dark: "/images/logo-dark.webp",
    },
  },
  accreditation: null,
  contact: {
    secretariat: "",
    address: "",
    phone: "",
    email: "",
    website: "",
  },
  navigation: [
    { label: "Beranda", href: "/" },
    { label: "Kurikulum", href: "/curriculum" },
    { label: "Divisi", href: "/divisions" },
    { label: "Konsulen", href: "/faculty" },
    { label: "Fasilitas", href: "/facilities" },
    { label: "Riset", href: "/research" },
    { label: "Pendaftaran", href: "/admission", isCta: true },
  ],
};

function Logo({
  light,
  dark,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { light: string; dark: string }) {
  const { resolvedTheme } = useTheme();
  const imgSrc = resolvedTheme === "dark" ? dark : light;

  if (!imgSrc) {
    return (
      <div
        {...props}
        className={`flex items-center justify-center h-9 w-9 text-[#0f480a] dark:text-[#ddb533] ${className ?? ""}`}
      >
        <Shield className="h-full w-full" />
      </div>
    );
  }

  return (
    <div {...props} className={`flex items-center justify-center h-9 w-9 ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imgSrc} alt="Logo" className="h-full w-full object-contain" />
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [site, setSite] = useState<SiteContent>(DEFAULT_SITE);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#090d16]">
      {/* Top institutional bar */}
      <div className="bg-[#0f480a] dark:bg-[#0b2914] px-4 py-2 text-xs text-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {site.accreditation ? (
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 bg-[#ddb533]" />
              <span className="text-[11px] uppercase tracking-wider font-semibold text-white">
                {site.accreditation.body} • Terakreditasi {site.accreditation.rating}
              </span>
              {site.accreditation.international && (
                <>
                  <span className="hidden sm:inline text-white/30">|</span>
                  <span className="hidden sm:inline text-[11px] text-[#f3d46b]">
                    {site.accreditation.international}
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="text-[11px] text-white/90 font-medium">
              {site.brand.departmentName}
            </div>
          )}
          <div className="hidden md:block text-[11px] text-white/80">
            {site.brand.hospital} • {site.brand.institution}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Logo
            light={site.brand.logo?.light || ""}
            dark={site.brand.logo?.dark || ""}
            className="flex h-9 w-9 items-center justify-center"
          />
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-wide text-[#224203] dark:text-white group-hover:text-[#0f480a] dark:group-hover:text-emerald-400 transition-colors leading-tight">
              {site.brand.navbarTitle}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 tracking-tight leading-tight">
              {site.brand.navbarSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          <nav className="flex items-center gap-1">
            {site.navigation.map((item) => {
              const active = isActive(item.href);
              if (item.isCta) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`ml-2 inline-flex items-center gap-1 whitespace-nowrap border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? "border-[#ddb533] bg-[#1a6113] dark:bg-emerald-500 text-white ring-1 ring-[#ddb533]"
                        : "border-[#0f480a] bg-[#0f480a] dark:border-emerald-500 dark:bg-emerald-600 text-white hover:bg-[#1a6113] dark:hover:bg-emerald-500"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap px-3 py-2 text-sm transition-colors border-b-2 ${
                    active
                      ? "border-[#0f480a] dark:border-emerald-400 bg-[#e7ede7] dark:bg-emerald-950/60 font-semibold text-[#0f480a] dark:text-emerald-300"
                      : "border-transparent font-medium text-slate-700 dark:text-slate-300 hover:text-[#0f480a] dark:hover:text-emerald-400 hover:bg-[#e7ede7]/60 dark:hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-2 pl-2 border-l border-slate-200 dark:border-white/10">
            <ThemeSwitch />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitch />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-700 dark:text-slate-300 hover:bg-[#e7ede7] dark:hover:bg-white/5"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#090d16] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {site.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2.5 text-xs font-semibold uppercase tracking-wider border-l-2 ${
                    item.isCta
                      ? active
                        ? "border-[#ddb533] bg-[#1a6113] dark:bg-emerald-500 text-white text-center mt-1"
                        : "border-transparent bg-[#0f480a] dark:bg-emerald-600 text-white text-center mt-1"
                      : active
                        ? "border-[#0f480a] dark:border-emerald-400 bg-[#e7ede7] dark:bg-emerald-950/60 text-[#0f480a] dark:text-emerald-300"
                        : "border-transparent text-slate-700 dark:text-slate-300 hover:bg-[#e7ede7] dark:hover:bg-white/5 hover:text-[#0f480a] dark:hover:text-emerald-400"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
