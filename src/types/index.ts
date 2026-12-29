export interface Project {
  id: string;
  title: string;
  client?: string;
  description: string;
  technologies: string[];
  keyFeatures?: string[];
  highlight?: string;
  githubUrl?: string;
  liveUrl?: string;
  category: 'Full Stack' | 'Backend' | 'Frontend' | 'Desktop' | 'CLI';
  featured?: boolean;
}

export type SoftwareSkillCategory =
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Databases'
  | 'Tools and Development Environment'
  | 'Development Practices';

export interface SoftwareSkill {
  id: string;
  name: string;
  category: SoftwareSkillCategory;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  achievements: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  website: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
