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

export interface CourseItem {
  id: string;
  title: string;
  duration: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface CompetencyCard {
  id: string;
  index: string;
  label: string;
  title: string;
  metric: string;
  metricSub: string;
  summary: string;
  highlights: string[];
}
