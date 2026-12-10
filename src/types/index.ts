export interface PageHeader {
  badge: string;
  title: string;
  description: string;
}

export interface SectionHeading {
  eyebrow: string;
  title: string;
  description?: string;
}

export interface Accreditation {
  rating: string;
  body: string;
  international: string;
  validUntil: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface SiteContent {
  brand: {
    departmentName: string;
    programName: string;
    shortName: string;
    navbarTitle: string;
    navbarSubtitle: string;
    institution: string;
    hospital: string;
    description: string;
    logo: {
      light?: string;
      dark?: string;
    };
  };
  accreditation: Accreditation | null;
  contact: {
    secretariat: string;
    address: string;
    phone: string;
    email: string;
    website: string;
  };
  navigation: NavigationItem[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  subtext: string;
}

export interface HomeContent {
  banner: {
    eyebrow: string;
    title: string;
  };
  intro: {
    headline: string;
    paragraphs: string[];
    image?: string;
  };
  stats: StatItem[];
  visionMission: {
    visionLabel: string;
    vision: string;
    missionLabel: string;
    missions: string[];
  };
  sections: {
    education: SectionHeading;
    research: SectionHeading;
    faculty: SectionHeading;
    facilities: SectionHeading;
    contact: SectionHeading;
  };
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

export interface CurriculumContent {
  pageHeader: PageHeader;
  stages: CurriculumStage[];
}

export interface Division {
  id: string;
  order: string;
  title: string;
  badge: string;
  icon: string;
  leadDoctor?: string;
  annualCases?: string;
  summary: string;
  overview: string;
  keyTech: string[];
  trainingHighlights: string[];
  facilities: string[];
  researchFocus: string[];
}

export interface DivisionsContent {
  pageHeader: PageHeader;
  items: Division[];
}

export interface FacultyMember {
  slug: string;
  name: string;
  role: string;
  academicRank: string;
  specialty: string;
  avatar?: string;
  email?: string;
  affiliations: string[];
  clinicDays?: string;
  clinicSchedule: Array<{
    hospital: string;
    days: string;
    hours: string;
  }>;
  metrics?: {
    scopusId?: string;
    hIndex?: number;
    citations?: number;
  } | null;
  bio?: string;
  education: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  publications: Array<{
    title: string;
    journal: string;
    year: number;
    doi?: string;
  }>;
}

export interface FacultyContent {
  pageHeader: PageHeader;
  items: FacultyMember[];
}

export interface Facility {
  id: string;
  name: string;
  location: string;
  description: string;
  image?: string;
  features: string[];
}

export interface FacilitiesContent {
  pageHeader: PageHeader;
  items: Facility[];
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

export interface ResearchContent {
  pageHeader: PageHeader;
  items: Publication[];
}

export interface AdmissionContent {
  pageHeader: PageHeader;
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
