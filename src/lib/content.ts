import type {
  AdmissionContent,
  CurriculumContent,
  Division,
  DivisionsContent,
  FacilitiesContent,
  FacultyContent,
  FacultyMember,
  HomeContent,
  ResearchContent,
  SiteContent,
} from "@/types";

function getBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "";
  }

  if (process.env.CONTENT_BASE_URL) {
    return process.env.CONTENT_BASE_URL.replace(/\/$/, "");
  }

  if (process.env.NEXT_PUBLIC_CONTENT_URL) {
    return process.env.NEXT_PUBLIC_CONTENT_URL.replace(/\/$/, "");
  }

  return "";
}

export async function fetchContent<T>(fileName: string): Promise<T> {
  const baseUrl = getBaseUrl();
  const normalized = fileName.startsWith("/") ? fileName : `/content/${fileName}`;
  const url = `${baseUrl}${normalized}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch content [${url}]: ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export function getSiteContent(): Promise<SiteContent> {
  return fetchContent<SiteContent>("site.json");
}

export function getHomeContent(): Promise<HomeContent> {
  return fetchContent<HomeContent>("home.json");
}

export function getCurriculumContent(): Promise<CurriculumContent> {
  return fetchContent<CurriculumContent>("curriculum.json");
}

export function getDivisionsContent(): Promise<DivisionsContent> {
  return fetchContent<DivisionsContent>("divisions.json");
}

export async function getDivisionById(id: string): Promise<Division | null> {
  const data = await getDivisionsContent();
  return data.items.find((item) => item.id === id) ?? null;
}

export function getFacultyContent(): Promise<FacultyContent> {
  return fetchContent<FacultyContent>("faculty.json");
}

export async function getFacultyBySlug(slug: string): Promise<FacultyMember | null> {
  const data = await getFacultyContent();
  return data.items.find((item) => item.slug === slug) ?? null;
}

export function getFacilitiesContent(): Promise<FacilitiesContent> {
  return fetchContent<FacilitiesContent>("facilities.json");
}

export function getResearchContent(): Promise<ResearchContent> {
  return fetchContent<ResearchContent>("research.json");
}

export function getAdmissionContent(): Promise<AdmissionContent> {
  return fetchContent<AdmissionContent>("admission.json");
}
