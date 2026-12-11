import type { CSSProperties } from 'react';

export interface BookSpineVisual {
  style: CSSProperties;
  bandAccent: string;
  heightClass: string;
}

const BOOK_SPINE_MAP: Record<string, BookSpineVisual> = {
  programming: {
    style: {
      backgroundColor: 'var(--spine-programming-bg)',
      color: 'var(--spine-programming-fg)',
      backgroundImage:
        'repeating-linear-gradient(-45deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 3px, transparent 3px, transparent 11px)',
    },
    bandAccent: 'rgba(255,255,255,0.28)',
    heightClass: 'md:h-[238px]',
  },
  'web-development': {
    style: {
      backgroundColor: 'var(--spine-web-bg)',
      color: 'var(--spine-web-fg)',
      backgroundImage:
        'radial-gradient(rgba(255,255,255,0.16) 1.5px, transparent 1.5px)',
      backgroundSize: '12px 12px',
    },
    bandAccent: 'rgba(255,255,255,0.28)',
    heightClass: 'md:h-[222px]',
  },
  'ai-ml': {
    style: {
      backgroundColor: 'var(--spine-aiml-bg)',
      color: 'var(--spine-aiml-fg)',
      backgroundImage:
        'repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 2px, transparent 2px, transparent 14px)',
    },
    bandAccent: 'rgba(255,255,255,0.26)',
    heightClass: 'md:h-[246px]',
  },
  databases: {
    style: {
      backgroundColor: 'var(--spine-db-bg)',
      color: 'var(--spine-db-fg)',
      backgroundImage:
        'repeating-linear-gradient(90deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 4px, transparent 4px, transparent 16px)',
    },
    bandAccent: 'rgba(255,255,255,0.24)',
    heightClass: 'md:h-[214px]',
  },
  tools: {
    style: {
      backgroundColor: 'var(--spine-tools-bg)',
      color: 'var(--spine-tools-fg)',
      backgroundImage:
        'linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
      backgroundSize: '14px 14px',
    },
    bandAccent: 'rgba(255,246,229,0.26)',
    heightClass: 'md:h-[232px]',
  },
  'cs-fundamentals': {
    style: {
      backgroundColor: 'var(--spine-cs-bg)',
      color: 'var(--spine-cs-fg)',
      backgroundImage:
        'repeating-linear-gradient(45deg, rgba(255,255,255,0.11) 0px, rgba(255,255,255,0.11) 2px, transparent 2px, transparent 10px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.11) 0px, rgba(255,255,255,0.11) 2px, transparent 2px, transparent 10px)',
    },
    bandAccent: 'rgba(255,255,255,0.28)',
    heightClass: 'md:h-[226px]',
  },
};

export function getBookSpineVisual(shelfId: string): BookSpineVisual {
  return BOOK_SPINE_MAP[shelfId] ?? BOOK_SPINE_MAP.programming;
}
