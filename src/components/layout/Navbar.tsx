"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Shield, ChevronRight } from "lucide-react";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import type { ProgramConfig } from "@/types";
import { getProgramConfig } from "@/lib/api";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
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
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#090d16]/90 backdrop-blur-xl">
      {/* Top micro-banner */}
      <div className="border-b border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-slate-950/60 px-4 py-1.5 text-xs text-slate-600 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 bg-cyan-600 dark:bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold">
              {config.program.accreditation.body} • TERAKREDITASI {config.program.accreditation.rating}
            </span>
            <span className="hidden sm:inline text-slate-400 dark:text-slate-600">|</span>
            <span className="hidden sm:inline font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {config.program.accreditation.international}
            </span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 hidden md:block font-mono text-[11px]">
            {config.program.hospital} • {config.program.institution}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-colors">
            <Shield className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-wider text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              PPDS ILMU BEDAH SARAF
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tracking-tight">
              FK USK — RSUDZA BANDA ACEH
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          <nav className="flex items-center gap-1">
            {config.navigation.map((item) => {
              if (item.isCta) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="ml-2 inline-flex items-center gap-1.5 border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-50 dark:bg-cyan-500/10 px-3.5 py-2 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all"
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
                  className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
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
            className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#090d16] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {config.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2 text-xs font-mono uppercase tracking-wider ${item.isCta
                  ? "bg-cyan-500 text-black text-center font-bold"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
