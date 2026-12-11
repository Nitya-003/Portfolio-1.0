import { createContext, useContext } from 'react';
import type { SectionId } from '../../data/types';

export interface HotspotContextValue {
  activeHotspot: SectionId | null;
  setActiveHotspot: (id: SectionId | null) => void;
  hoveredBook: string | null;
  setHoveredBook: (label: string | null) => void;
  onSelect: (sectionId: SectionId) => void;
  onInteract: () => void;
}

export const HotspotContext = createContext<HotspotContextValue | null>(null);

export function useOptionalHotspotContext(): HotspotContextValue | null {
  return useContext(HotspotContext);
}

export function useHotspotContext() {
  const ctx = useContext(HotspotContext);
  if (!ctx) {
    throw new Error('Hotspot components must be used inside HotspotProvider');
  }
  return ctx;
}
