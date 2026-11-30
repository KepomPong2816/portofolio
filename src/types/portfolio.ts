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
    x: string;
  };
}

export interface ServiceItem {
  id: string;
  icon: "server" | "credit-card" | "cpu" | "database";
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  accent: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Backend" | "IoT" | "Fullstack" | "Academic";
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
  experiences: ExperienceItem[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
}
