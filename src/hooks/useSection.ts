import { useCallback, useEffect, useRef, useState } from 'react';
import { SECTIONS } from '../data/content';
import type { SectionId } from '../data/types';

const VALID_SECTION_IDS = new Set<SectionId>(SECTIONS.map((s) => s.id));

function parseHashSection(hash: string): SectionId | null {
  const cleaned = hash.replace(/^#/, '').trim();
  return VALID_SECTION_IDS.has(cleaned as SectionId)
    ? (cleaned as SectionId)
    : null;
}

/**
 * Tracks the active portfolio section in React state and URL hash (#projects, etc.),
 * supports browser Back/Forward navigation, and returns focus to the opener on close.
 */
export function useSection(initialSection: SectionId | null = null) {
  const [activeSection, setActiveSection] = useState<SectionId | null>(() => {
    if (typeof window === 'undefined') return initialSection;
    return parseHashSection(window.location.hash) ?? initialSection;
  });

  const openerRef = useRef<HTMLElement | null>(null);
  const lastSectionRef = useRef<SectionId | null>(activeSection);
  const pushedHashRef = useRef(false);

  const restoreFocus = useCallback((closedSection: SectionId | null) => {
    const target =
      openerRef.current && document.contains(openerRef.current)
        ? openerRef.current
        : closedSection
          ? document.querySelector<HTMLElement>(
              `[data-hotspot-button="${closedSection}"], [data-mobile-card="${closedSection}"]`,
            )
          : null;

    openerRef.current = null;

    if (target) {
      window.requestAnimationFrame(() => {
        target.focus();
      });
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseHashSection(window.location.hash);
      setActiveSection((prev) => {
        if (prev && !next) {
          pushedHashRef.current = false;
          restoreFocus(prev);
        }
        lastSectionRef.current = next;
        return next;
      });
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [restoreFocus]);

  const openSection = useCallback(
    (section: SectionId, triggerEl?: HTMLElement | null) => {
      const fallbackTrigger =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      openerRef.current =
        triggerEl ??
        document.querySelector<HTMLElement>(
          `[data-hotspot-button="${section}"], [data-mobile-card="${section}"]`,
        ) ??
        fallbackTrigger;

      lastSectionRef.current = section;
      setActiveSection(section);

      const targetHash = `#${section}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ section }, '', targetHash);
        pushedHashRef.current = true;
      }
    },
    [],
  );

  const closeSection = useCallback(() => {
    const closingSection = lastSectionRef.current;
    lastSectionRef.current = null;
    setActiveSection(null);

    if (parseHashSection(window.location.hash)) {
      if (pushedHashRef.current) {
        pushedHashRef.current = false;
        window.history.back();
      } else {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
      }
    }

    restoreFocus(closingSection);
  }, [restoreFocus]);

  return { activeSection, openSection, closeSection };
}
