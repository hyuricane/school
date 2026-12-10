"use client";

import { useEffect, useState } from "react";
import {
  getAdmissionContent,
  getCurriculumContent,
  getDivisionsContent,
  getFacilitiesContent,
  getFacultyContent,
  getHomeContent,
  getResearchContent,
  getSiteContent,
} from "@/lib/content";
import { AdmissionCta } from "@/components/home/AdmissionCta";
import { EducationDivisionsSection } from "@/components/home/EducationDivisionsSection";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { FacultySpotlight } from "@/components/home/FacultySpotlight";
import { HeroSection } from "@/components/home/HeroSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { LoadingState } from "@/components/ui/LoadingState";
import type {
  AdmissionContent,
  CurriculumContent,
  DivisionsContent,
  FacilitiesContent,
  FacultyContent,
  HomeContent,
  ResearchContent,
  SiteContent,
} from "@/types";

export default function HomePage() {
  const [data, setData] = useState<{
    site: SiteContent;
    home: HomeContent;
    curriculum: CurriculumContent;
    divisions: DivisionsContent;
    facilities: FacilitiesContent;
    faculty: FacultyContent;
    admission: AdmissionContent;
    research: ResearchContent;
  } | null>(null);

  useEffect(() => {
    let isMounted = true;
    Promise.all([
      getSiteContent(),
      getHomeContent(),
      getCurriculumContent(),
      getDivisionsContent(),
      getFacilitiesContent(),
      getFacultyContent(),
      getAdmissionContent(),
      getResearchContent(),
    ]).then(([site, home, curriculum, divisions, facilities, faculty, admission, research]) => {
      if (isMounted) {
        setData({ site, home, curriculum, divisions, facilities, faculty, admission, research });
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!data) {
    return <LoadingState />;
  }

  return (
    <div className="flex flex-col">
      <HeroSection site={data.site} home={data.home} />
      <EducationDivisionsSection
        section={data.home.sections.education}
        stages={data.curriculum.stages}
        divisions={data.divisions.items}
      />
      <ResearchSection
        section={data.home.sections.research}
        publications={data.research.items}
      />
      <FacultySpotlight
        section={data.home.sections.faculty}
        faculty={data.faculty.items}
      />
      <FacilitiesPreview
        section={data.home.sections.facilities}
        facilities={data.facilities.items}
      />
      <AdmissionCta
        section={data.home.sections.contact}
        admission={data.admission}
        site={data.site}
      />
    </div>
  );
}
