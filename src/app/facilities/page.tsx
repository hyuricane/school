"use client";

import { useEffect, useState } from "react";
import { getFacilities } from "@/lib/api";
import { Microscope, MapPin, Check, Building2 } from "lucide-react";
import { LoadingState } from "@/components/ui/LoadingState";
import { ContentImage } from "@/components/ui/ContentImage";
import type { Facility } from "@/types";

export default function FacilitiesPage() {
  const [facilities, setFacilities] = useState<Facility[] | null>(null);

  useEffect(() => {
    let isMounted = true;
    getFacilities().then((res) => {
      if (isMounted) setFacilities(res);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  if (!facilities) {
    return <LoadingState endpoint="/api/v1/facilities.json" />;
  }

  return (
    <div className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 border border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-800 dark:text-cyan-300 uppercase tracking-wider">
            <Microscope className="h-3.5 w-3.5" />
            <span>Fasilitas & Infrastruktur Mutakhir</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            Laboratorium Simulasi & Jejaring Rumah Sakit
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pusat keunggulan pendidikan yang menyediakan sarana pelatihan bedah saraf dengan teknologi mutakhir untuk memastikan kesiapan operasi mandiri yang aman dan presisi tinggi.
          </p>
        </div>

        <div className="space-y-6">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 overflow-hidden backdrop-blur-md shadow-xs dark:shadow-none"
            >
              <div className="aspect-[21/9] max-h-64 w-full bg-[#0d1f14] border-b border-slate-200 dark:border-white/10 overflow-hidden">
                <ContentImage
                  src={fac.image}
                  fallbackSrc="/images/defaults/facility-lab.svg"
                  alt={fac.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 dark:border-white/10 gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {fac.name}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-cyan-700 dark:text-cyan-400 font-mono mt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{fac.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {fac.description}
              </p>

              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Kelengkapan & Fitur Unggulan:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fac.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-white/5 p-3.5 text-xs text-slate-800 dark:text-slate-200 font-mono">
                      <Check className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
