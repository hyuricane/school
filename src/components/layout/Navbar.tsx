"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield, ChevronRight } from "lucide-react";
import type { ProgramConfig } from "@/types";

export function Navbar({ config }: { config: ProgramConfig }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#090d16]/80 backdrop-blur-xl">
      {/* Top micro-banner */}
      <div className="border-b border-white/5 bg-slate-950/40 px-4 py-1.5 text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-medium text-slate-300">
              {config.program.accreditation.body} Terakreditasi {config.program.accreditation.rating}
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="hidden sm:inline text-slate-400">
              {config.program.accreditation.international}
            </span>
          </div>
          <div className="text-slate-400 hidden md:block">
            {config.program.hospital} • {config.program.institution}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <Shield className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              PPDS ILMU BEDAH SARAF
            </span>
            <span className="text-xs text-slate-400 font-mono">
              FKUI — RSCM JAKARTA
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {config.navigation.map((item) => {
            if (item.isCta) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:brightness-110 transition-all"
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
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-b border-white/10 bg-[#090d16] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {config.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  item.isCta
                    ? "bg-cyan-500 text-white text-center font-semibold"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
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
