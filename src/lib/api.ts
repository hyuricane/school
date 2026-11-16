import fs from "node:fs/promises";
import path from "node:path";
import type {
  ProgramConfig,
  StatItem,
  CurriculumStage,
  DivisionSummary,
  DivisionDetail,
  AdmissionInfo,
  FacultySummary,
  FacultyDetail,
  Facility,
  Publication,
} from "@/types";

const DATA_ROOT = path.join(process.cwd(), "data/api/v1");

async function readJson<T>(relativePath: string): Promise<T> {
  const filePath = path.join(DATA_ROOT, relativePath);
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data) as T;
}

export async function getProgramConfig(): Promise<ProgramConfig> {
  return readJson<ProgramConfig>("program-config.json");
}

export async function getStats(): Promise<StatItem[]> {
  return readJson<StatItem[]>("stats.json");
}

export async function getCurriculumStages(): Promise<CurriculumStage[]> {
  return readJson<CurriculumStage[]>("curriculum/stages.json");
}

export async function getDivisions(): Promise<DivisionSummary[]> {
  return readJson<DivisionSummary[]>("divisions/index.json");
}

export async function getDivisionById(id: string): Promise<DivisionDetail | null> {
  try {
    return await readJson<DivisionDetail>(`divisions/${id}.json`);
  } catch {
    return null;
  }
}

export async function getAdmissionInfo(): Promise<AdmissionInfo> {
  return readJson<AdmissionInfo>("admission/requirements.json");
}

export async function getFacultyList(): Promise<FacultySummary[]> {
  return readJson<FacultySummary[]>("faculty/index.json");
}

export async function getFacultyBySlug(slug: string): Promise<FacultyDetail | null> {
  try {
    return await readJson<FacultyDetail>(`faculty/${slug}.json`);
  } catch {
    return null;
  }
}

export async function getFacilities(): Promise<Facility[]> {
  return readJson<Facility[]>("facilities.json");
}

export async function getPublications(): Promise<Publication[]> {
  return readJson<Publication[]>("research/publications.json");
}
