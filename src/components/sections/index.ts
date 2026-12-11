import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import type { SectionId } from '../../data/types';

export const ProjectsSection = lazy(() => import('./Projects'));
export const SkillsSection = lazy(() => import('./Skills'));
export const AboutSection = lazy(() => import('./About'));
export const AchievementsSection = lazy(() => import('./Achievements'));
export const JourneySection = lazy(() => import('./Journey'));
export const ContactSection = lazy(() => import('./Contact'));

export const SECTION_COMPONENTS: Record<
  SectionId,
  LazyExoticComponent<ComponentType>
> = {
  projects: ProjectsSection,
  skills: SkillsSection,
  about: AboutSection,
  achievements: AchievementsSection,
  journey: JourneySection,
  contact: ContactSection,
};
