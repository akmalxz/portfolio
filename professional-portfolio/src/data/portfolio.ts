import contactData from './contact.json';
import educationData from './education.json';
import experienceData from './experience.json';
import projectsData from './projects.json';
import publicationsData from './publications.json';
import skillsData from './skills.json';

export interface ProfileLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  highlight: string;
  logoUrl?: string;
  thesisTitle?: string;
  thesisUrl?: string;
}

export interface PublicationEntry {
  title: string;
  authors: string;
  venue: string;
  type: 'Journal' | 'Conference';
  url?: string;
}

export interface ReferenceEntry {
  name: string;
  role: string;
  organization: string;
  email: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface PipelineStage {
  stage: string;
  detail: string;
}

export interface EngineeringTradeoff {
  bottleneck: string;
  decision: string;
}

export interface ProjectEntry {
  id: string;
  category: string;
  spineTitle: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  metrics: MetricItem[];
  pipeline: PipelineStage[];
  tradeoff: EngineeringTradeoff;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  callNumber: string;
}

export interface ExperienceEntry {
  id: string;
  category: string;
  spineTitle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  shortSubtitle: string;
  period: string;
  logoUrl?: string;
  summary: string;
  metrics: MetricItem[];
  pipeline: PipelineStage[];
  tradeoff: EngineeringTradeoff;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  callNumber: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  avatarUrl?: string;
  role: string;
  email: string;
  linkedin: string;
  status: string;
  aboutHeading: string;
  aboutBody: string[];
  skillGroups: SkillGroup[];
  education: EducationEntry[];
  publications: PublicationEntry[];
  references: ReferenceEntry[];
  links: ProfileLink[];
}

export const PROFILE: ProfileData = {
  ...skillsData,
  ...contactData,
  education: educationData,
  publications: publicationsData as PublicationEntry[],
};

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parsePeriodOrder(period: string): number {
  const yearMatch = period.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? Number.parseInt(yearMatch[0], 10) : 0;
  const [monthRaw = ''] = period.trim().split(/\s+/);
  const month = MONTH_INDEX[monthRaw.slice(0, 3).toLowerCase()] ?? 0;
  return year * 12 + month;
}

export const PROJECTS: ProjectEntry[] = [...projectsData].sort(
  (a, b) => parsePeriodOrder(b.period) - parsePeriodOrder(a.period)
);
export const EXPERIENCE: ExperienceEntry[] = experienceData;
