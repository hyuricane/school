"use client";

import { useEffect, useState } from "react";
import {
  getProgramConfig,
  getStats,
  getCurriculumStages,
  getDivisions,
  getFacilities,
  getFacultyList,
  getAdmissionInfo,
  getPublications,
} from "@/lib/api";
import { HeroSection } from "@/components/home/HeroSection";
import { EducationDivisionsSection } from "@/components/home/EducationDivisionsSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { FacultySpotlight } from "@/components/home/FacultySpotlight";
import { AdmissionCta } from "@/components/home/AdmissionCta";
import { LoadingState } from "@/components/ui/LoadingState";
import type {
  ProgramConfig,
  StatItem,
  CurriculumStage,
  DivisionSummary,
  Facility,
  FacultySummary,
  AdmissionInfo,
  Publication,
} from "@/types";

export default function HomePage() {
  const [data, setData] = useState<{
    config: ProgramConfig;
    stats: StatItem[];
    stages: CurriculumStage[];
    divisions: DivisionSummary[];
    facilities: Facility[];
    faculty: FacultySummary[];
    admission: AdmissionInfo;
    publications: Publication[];
  } | null>(null);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      getProgramConfig(),
      getStats(),
      getCurriculumStages(),
      getDivisions(),
      getFacilities(),
      getFacultyList(),
      getAdmissionInfo(),
      getPublications(),
    ]).then(
      ([config, stats, stages, divisions, facilities, faculty, admission, publications]) => {
        if (isMounted) {
          setData({
            config,
            stats,
            stages,
            divisions,
            facilities,
            faculty,
            admission,
            publications,
          });
        }
      },
    );

    return () => {
      isMounted = false;
    };
  }, []);

  if (!data) {
    return (
      <LoadingState endpoint="/api/v1/[config, stats, stages, divisions, facilities, faculty, admission, publications]" />
    );
  }

  return (
    <div className="flex flex-col">
      {/* Sections 1, 2, 3: Department Title Band + Editorial Intro Split + Visi & Misi */}
      <HeroSection config={data.config} stats={data.stats} />
      {/* Section 4: Program Pendidikan dan Pelatihan + Divisi Sub-Spesialisasi (50/50 Split) */}
      <EducationDivisionsSection stages={data.stages} divisions={data.divisions} />
      {/* Section 5: Riset dan Inovasi (Centered 3-Column Grid) */}
      <ResearchSection publications={data.publications} />
      {/* Section 6: Para Ahli Departemen (Centered Multi-Column Personnel Grid) */}
      <FacultySpotlight faculty={data.faculty} />
      {/* Section 7: Fasilitas & Dampak + Contact Info & Admissions */}
      <FacilitiesPreview facilities={data.facilities} />
      <AdmissionCta admission={data.admission} config={data.config} />
    </div>
  );
}
