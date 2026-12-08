export interface SocialLinks {
  email: string;
  phone: string;
  github?: string;
  linkedin?: string;
}

export interface ProfileStat {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  branch: string;
  duration: string;
  institution: string;
  location: string;
  score?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  availability: string;
  location: string;
  resumePath: string;
  resumeFileName: string;
  portraitPath: string;
  social: SocialLinks;
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    supportingText: string;
    techBadges: string[];
  };
  stats: ProfileStat[];
  about: {
    headline: string;
    summaryParagraphs: string[];
    technicalInterests: string[];
    developmentPhilosophy: string[];
    teamValue: string[];
    careerFocus: string;
  };
  education: EducationItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  isCurrent?: boolean;
  techStack: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  isPersonalLearning?: boolean;
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  architectureHighlights: string[];
  projectUrl?: string;
  platformLabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Smartphone"
    | "Code2"
    | "Layers"
    | "Server"
    | "Database"
    | "Wrench"
    | "Gauge";
  skills: string[];
}
