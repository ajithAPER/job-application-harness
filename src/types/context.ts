export interface Metric {
  value: string;
  description: string;
  confidence: "measured" | "estimated" | "approximate";
}

export interface Achievement {
  id: string;
  headline: string;
  story: string;
  metrics: Metric[];
  keywords: string[];
  tags: string[];
}

export interface WorkExperience {
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  url?: string;
  teamContext: string;
  roleContext: string;
  achievements: Achievement[];
  technologies: string[];
}

export interface Skill {
  name: string;
  level: "expert" | "proficient" | "familiar";
  yearsOfExperience: number;
  context: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  name: string;
  description: string;
  url?: string;
  role: string;
  startDate: string;
  endDate?: string;
  achievements: Achievement[];
  technologies: string[];
  openSource: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  graduationYear: number;
  gpa?: string;
  highlights: string[];
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  website?: string;
  summary: string;
  targetRoles: string[];
  targetCompanyTypes: string[];
}

export interface WorkAuthorization {
  authorizedToWork: boolean;
  sponsorshipRequired: boolean;
  visaType?: string;
  visaValidityYears?: number;
  notes?: string;
}

export interface Demographics {
  workAuthorization: WorkAuthorization;
  ethnicity?: string;
  gender?: string;
  protectedVeteranStatus?: boolean;
  disabilityStatus?: string;
}

export interface FullContext {
  profile: Profile;
  experience: WorkExperience[];
  skills: SkillCategory[];
  projects: Project[];
  education: Education[];
  demographics?: Demographics;
}
