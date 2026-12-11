import type { Project } from '../../../data/types';

export type FolderTabTone = 'sage' | 'blush' | 'sky' | 'sun' | 'wood';

const TAB_TONE_ORDER: FolderTabTone[] = [
  'sage',
  'sky',
  'blush',
  'sun',
  'wood',
  'sage',
];

export function getFolderTone(index: number): FolderTabTone {
  return TAB_TONE_ORDER[index % TAB_TONE_ORDER.length];
}

export interface PlaceholderSlideMeta {
  id: string;
  variant: 'overview' | 'architecture' | 'features';
  caption: string;
  alt: string;
}

export function buildPlaceholderSlides(
  project: Project,
): PlaceholderSlideMeta[] {
  return [
    {
      id: `${project.id}-overview`,
      variant: 'overview',
      caption: `${project.title} — Concept & Workspace Preview`,
      alt: `Illustrated overview mockup for ${project.title}: ${project.tagline}`,
    },
    {
      id: `${project.id}-architecture`,
      variant: 'architecture',
      caption: `${project.title} — Stack & Pipeline Flow`,
      alt: `Illustrated stack diagram for ${project.title} highlighting ${project.tech.slice(0, 4).join(', ')}`,
    },
    {
      id: `${project.id}-features`,
      variant: 'features',
      caption: `${project.title} — Key Highlights`,
      alt: `Illustrated feature checklist preview for ${project.title}`,
    },
  ];
}
