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

export default async function HomePage() {
  const [config, stats, stages, divisions, facilities, faculty, admission] =
    await Promise.all([
      getProgramConfig(),
      getStats(),
      getCurriculumStages(),
      getDivisions(),
      getFacilities(),
      getFacultyList(),
      getAdmissionInfo(),
    ]);

  return (
    <div className="flex flex-col">
      <HeroSection config={config} stats={stats} />
      <StagesBentoGrid stages={stages} />
      <DivisionsGrid divisions={divisions} />
      <FacilitiesPreview facilities={facilities} />
      <FacultySpotlight faculty={faculty} />
      <AdmissionCta admission={admission} />
    </div>
  );
}
