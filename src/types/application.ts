export type ApplicationStatus =
  | "drafting"
  | "ready"
  | "submitted"
  | "screening"
  | "interviewing"
  | "offer"
  | "rejected"
  | "withdrawn";

export type ATSType =
  | "linkedin"
  | "greenhouse"
  | "lever"
  | "workday"
  | "email"
  | "other";

export interface StatusEvent {
  status: ApplicationStatus;
  date: string;
  note?: string;
}

export interface Contact {
  name: string;
  title: string;
  email?: string;
  linkedin?: string;
  relation: "recruiter" | "hiring-manager" | "interviewer" | "referral";
}

export interface GenerationMeta {
  resumeGeneratedAt?: string;
  coverLetterGeneratedAt?: string;
  keywordsMatched: string[];
  keywordsMissed: string[];
  tailoringNotes: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  jobUrl: string;
  atsType: ATSType;
  status: ApplicationStatus;
  appliedDate?: string;
  createdAt: string;
  updatedAt: string;
  statusHistory: StatusEvent[];
  contacts: Contact[];
  notes: string;
  generationMeta: GenerationMeta;
}
