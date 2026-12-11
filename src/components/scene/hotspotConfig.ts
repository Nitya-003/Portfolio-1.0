import type { SectionId } from '../../data/types';

export interface HotspotBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HotspotConfig {
  sectionId: SectionId;
  label: string;
  ariaLabel: string;
  bounds: HotspotBounds;
  tagOffset: { x: number; y: number };
}

/**
 * Logical keyboard Tab order:
 * laptop (projects) -> bookshelf (skills) -> diary (about) ->
 * photos (achievements) -> window (journey) -> envelope (contact)
 */
export const HOTSPOTS: HotspotConfig[] = [
  {
    sectionId: 'projects',
    label: 'Projects',
    ariaLabel: 'Open projects: laptop',
    bounds: { x: 632, y: 492, width: 162, height: 108 },
    tagOffset: { x: 713, y: 478 },
  },
  {
    sectionId: 'skills',
    label: 'Skills',
    ariaLabel: 'Open skills: bookshelf',
    bounds: { x: 1135, y: 115, width: 380, height: 575 },
    tagOffset: { x: 1325, y: 98 },
  },
  {
    sectionId: 'about',
    label: 'About',
    ariaLabel: 'Open about: diary',
    bounds: { x: 798, y: 550, width: 134, height: 66 },
    tagOffset: { x: 865, y: 534 },
  },
  {
    sectionId: 'achievements',
    label: 'Achievements',
    ariaLabel: 'Open achievements: photos',
    bounds: { x: 525, y: 105, width: 420, height: 292 },
    tagOffset: { x: 735, y: 414 },
  },
  {
    sectionId: 'journey',
    label: 'Journey',
    ariaLabel: 'Open journey: window',
    bounds: { x: 108, y: 112, width: 340, height: 348 },
    tagOffset: { x: 278, y: 478 },
  },
  {
    sectionId: 'contact',
    label: 'Contact',
    ariaLabel: 'Open contact: envelope',
    bounds: { x: 1010, y: 546, width: 82, height: 58 },
    tagOffset: { x: 1051, y: 526 },
  },
];
