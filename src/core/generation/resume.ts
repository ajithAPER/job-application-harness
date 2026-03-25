/**
 * Resume type definitions used by the render scripts and the application-generator agent.
 * The actual content generation is handled by the application-generator sub-agent,
 * which writes a generation-data.json file matching StructuredResume.
 */

export interface ResumeSection {
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  url?: string;
  bullets: string[];
  technologies: string[];
}

export interface ResumeProjectSection {
  name: string;
  description: string;
  url?: string;
  bullets: string[];
  technologies: string[];
}

export interface StructuredResume {
  summary: string;
  selectedExperience: ResumeSection[];
  selectedProjects: ResumeProjectSection[];
  keywordsMatched: string[];
  keywordsMissed: string[];
  tailoringNotes: string;
  sectionOrder?: string[];
}
