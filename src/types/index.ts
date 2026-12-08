export interface SocialLinks {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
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
  affiliation: string;
}

export interface ProfileData {
  name: string;
  title: string;
  experienceYears: string;
  availability: string;
  location: string;
  resumePath: string;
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
  education: EducationItem;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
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
    | "Flame"
    | "Gauge"
    | "Rocket"
    | "Sparkles";
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  platform: string;
  duration: string;
  date: string;
  instructors: string[];
  certificateUrl: string;
}
