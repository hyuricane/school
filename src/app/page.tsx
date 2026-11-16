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
} from "@/lib/api";
import { HeroSection } from "@/components/home/HeroSection";
import { StagesBentoGrid } from "@/components/home/StagesBentoGrid";
import { DivisionsGrid } from "@/components/home/DivisionsGrid";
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
    ]).then(([config, stats, stages, divisions, facilities, faculty, admission]) => {
      if (isMounted) {
        setData({ config, stats, stages, divisions, facilities, faculty, admission });
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!data) {
    return <LoadingState endpoint="/api/v1/[config, stats, stages, divisions, facilities, faculty, admission]" />;
  }

  return (
    <div className="flex flex-col">
      <HeroSection config={data.config} stats={data.stats} />
      <StagesBentoGrid stages={data.stages} />
      <DivisionsGrid divisions={data.divisions} />
      <FacilitiesPreview facilities={data.facilities} />
      <FacultySpotlight faculty={data.faculty} />
      <AdmissionCta admission={data.admission} />
    </div>
  );
}
