export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProfileData {
  name: string;
  brandName: string;
  roleTitle: LocalizedText;
  available: boolean;
  email: string;
  location: LocalizedText;
  avatarUrl: string;
  cvUrl: string;
  stats: {
    projects: string;
    years: string;
  };
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
  };
}

export interface ServiceItem {
  id: string;
  icon: "server" | "credit-card" | "cpu" | "database" | "layout" | "clipboard-check";
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  accent: string;
}

export interface ProjectCaseStudy {
  role: LocalizedText;
  challenge: LocalizedText;
  architecture: LocalizedText;
  impact: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Backend" | "IoT" | "Fullstack" | "Academic";
  visibility: "public" | "private";
  status?: "live" | "coming-soon" | "private";
  description: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  tags: string[];
  imageUrl: string;
  repoUrl: string;
  liveUrl: string;
  featured: boolean;
  caseStudy?: ProjectCaseStudy;
}

export interface CertificationItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  issued: LocalizedText;
  validUntil?: LocalizedText;
  active: boolean;
  credentialUrl?: string;
}

export interface CommunityEventItem {
  id: string;
  title: LocalizedText;
  organizer: string;
  role: LocalizedText;
  date: LocalizedText;
  location: string;
  certificateUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  location: string;
  description: LocalizedText;
  impact: LocalizedText;
  responsibilities: {
    id: string[];
    en: string[];
  };
  tags: string[];
  accent: string;
}

export interface PortfolioData {
  profile: ProfileData;
  services: ServiceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  communityEvents: CommunityEventItem[];
  experiences: ExperienceItem[];
}
