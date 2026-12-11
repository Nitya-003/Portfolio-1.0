export type SectionId =
  | 'projects'
  | 'skills'
  | 'about'
  | 'achievements'
  | 'journey'
  | 'contact';

export type ThemeMode = 'light' | 'dark';

export interface SectionMeta {
  id: SectionId;
  label: string;
  objectLabel: string;
  teaser: string;
}

export interface Profile {
  name: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface AboutCurrently {
  reading: string;
  building: string;
  listening: string;
  note: string;
}

export interface AboutContent {
  entry: string;
  traits: string[];
  interests: string[];
  currently: AboutCurrently;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  live?: string;
  screenshots: string[];
  featured: boolean;
}

export interface SkillItem {
  name: string;
  optional?: boolean;
  confirm?: boolean;
}

export interface SkillShelf {
  id: string;
  title: string;
  description?: string;
  items: SkillItem[];
}

export type AchievementMotif =
  | 'trophy'
  | 'star'
  | 'rocket'
  | 'pen'
  | 'medal';

export interface Achievement {
  id: string;
  title: string;
  year?: string;
  motif: AchievementMotif;
  description: string;
}

export type JourneyCategory =
  | 'work'
  | 'opensource'
  | 'organising'
  | 'programs'
  | 'communities'
  | 'education';

export interface JourneyItem {
  id: string;
  category: JourneyCategory;
  title: string;
  org: string;
  start: string;
  end?: string;
  description?: string;
  link?: string;
}

export interface PortfolioContent {
  profile: Profile;
  about: AboutContent;
  projects: Project[];
  skills: SkillShelf[];
  achievements: Achievement[];
  journey: JourneyItem[];
  journeyCategories: Record<JourneyCategory, string>;
  sections: SectionMeta[];
}
