export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: 'Expert' | 'Advanced' | 'Proficient';
    isHighlight?: boolean;
    iconName?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  duration: string;
  type?: string;
  achievements: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  image: string;
  problem: string;
  solution: string;
  techStack: string[];
  keyFeatures: string[];
  challengesSolved: string[];
  myContribution: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudy: {
    overview: string;
    architectureDetails: string[];
    performanceGains: string[];
    lessonsLearned: string;
  };
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface AiWorkflow {
  title: string;
  category: string;
  description: string;
  practicalExample: string;
  productivityGain: string;
  toolUsed: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  relationship: string;
  avatarSeed: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score: string;
  highlights: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date?: string;
  description: string;
  credentialUrl?: string;
}
