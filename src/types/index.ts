export interface ProgramConfig {
  program: {
    name: string;
    shortName: string;
    institution: string;
    hospital: string;
    accreditation: {
      rating: string;
      body: string;
      international: string;
      validUntil: string;
    };
    tagline: string;
    description: string;
    logoImage: {
      light?: string;
      dark?: string;
    };
    heroImage?: string;
    contact: {
      secretariat: string;
      address: string;
      phone: string;
      email: string;
      website: string;
    };
  };
  navigation: Array<{
    label: string;
    href: string;
    isCta?: boolean;
  }>;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  subtext: string;
}

export interface CurriculumStage {
  stage: string;
  id: string;
  name: string;
  semesters: string;
  duration: string;
  badge: string;
  focus: string;
  competencies: string[];
  hospitalRotations: string[];
  logbookTarget: string;
}

export interface DivisionSummary {
  id: string;
  order: string;
  title: string;
  badge: string;
  summary: string;
  leadDoctor: string;
  annualCases: string;
  keyTech: string[];
  icon: string;
}

export interface DivisionDetail {
  id: string;
  order: string;
  title: string;
  badge: string;
  leadDoctor: string;
  overview: string;
  annualCases: string;
  residentTrainingHighlights: string[];
  facilities: string[];
  researchFocus: string[];
}

export interface AdmissionInfo {
  academicYear: string;
  programName: string;
  duration: string;
  degree: string;
  intakePeriods: Array<{
    name: string;
    registration: string;
    selectionDate: string;
    commencement: string;
    status: string;
  }>;
  requirements: Array<{
    category: string;
    badge: string;
    items: string[];
  }>;
  selectionStages: Array<{
    step: string;
    title: string;
    desc: string;
  }>;
  fundingOptions: Array<{
    name: string;
    type: string;
    coverage: string;
  }>;
}

export interface FacultySummary {
  slug: string;
  name: string;
  role: string;
  academicRank: string;
  specialty: string;
  avatar?: string;
  affiliations: string[];
  hIndex?: number;
  citations?: number;
  clinicDays?: string;
}

export interface FacultyDetail {
  slug: string;
  name: string;
  title: string;
  academicRank: string;
  email: string;
  avatar?: string;
  affiliations: string[];
  specialty: string;
  bio: string;
  education: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  clinicSchedule: Array<{
    hospital: string;
    days: string;
    hours: string;
  }>;
  metrics?: {
    scopusId: string;
    hIndex: number;
    citations: number;
  };
  publications: Array<{
    title: string;
    journal: string;
    year: number;
    doi: string;
  }>;
}

export interface Facility {
  id: string;
  name: string;
  location: string;
  description: string;
  image?: string;
  features: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi: string;
  division: string;
  indexing: string;
  image?: string;
  abstract: string;
}
