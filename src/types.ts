export type ProjectCategory = 'all' | 'web' | 'ecommerce' | 'growth';

export interface BeforeAfterMetric {
  label: string;
  before: string;
  after: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  challenge?: string;
  solution?: string;
  reelPreview?: {
    hookTitle: string;
    duration: string;
    watchRetention: string;
    format: string;
  };
  category: 'web' | 'ecommerce' | 'growth';
  categoryLabel: string;
  tags: string[];
  metrics: string;
  featured: boolean;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  deliverables?: string[];
  beforeAfter?: BeforeAfterMetric[];
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billingCycle: string;
  badge?: string;
  popular?: boolean;
  serviceMatch: string;
  budgetMatch: string;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  skills: {
    name: string;
    level: string;
    icon?: string;
    highlight?: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  projectType: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  highlights: string[];
  deliverables: string[];
  badge: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
}

export interface TechnicalSkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface CvProjectItem {
  id: string;
  title: string;
  stack: string;
  description: string;
  liveUrl?: string;
}
