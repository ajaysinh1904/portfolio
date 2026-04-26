export interface Experience {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  techStack: string[];
  description: string;
  links?: {
    github?: string;
    live?: string;
  };
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  details?: string;
}

export interface Achievement {
  title: string;
  description?: string;
}

export interface ResumeData {
  fullName: string;
  role: string;
  about: string;
  email: string;
  phone: string;
  location?: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    leetcode?: string;
    portfolio?: string;
  };
  skills: {
    category: string;
    items: string[];
  }[];
  techStack: string[]; // Key technologies
  experience: Experience[];
  projects: Project[];
  education: Education[];
  achievements: Achievement[];
  certifications: string[];
  services: string[];
}

export const INITIAL_SERVICES = [
  "Software Architecture",
  "Full Stack Development",
  "Frontend Development",
  "Backend APIs",
  "Bug Fixing",
  "Performance Optimization",
  "Database Optimization",
  "System Design",
  "API Integration",
  "SaaS Development"
];
