import type { JourneyCategory, JourneyItem } from '../../../data/types';

const MONTHS: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

/** Converts a JourneyItem's start string into a sortable YYYYMMDD number. */
export function getJourneyChronologyScore(item: JourneyItem): number {
  const raw = item.start.trim();
  if (!raw) {
    return 20250515;
  }

  const yearMatch = raw.match(/\b(\d{4})\b/);
  if (!yearMatch) {
    return 20250515;
  }
  const year = Number(yearMatch[1]);

  let month = 8;
  for (const [abbr, num] of Object.entries(MONTHS)) {
    if (new RegExp(`\\b${abbr}`, 'i').test(raw)) {
      month = num;
      break;
    }
  }

  const dayMatch = raw.match(/^(\d{1,2})\b/);
  const day = dayMatch ? Number(dayMatch[1]) : 1;

  return year * 10000 + month * 100 + day;
}

export function sortJourneyChronologically(items: JourneyItem[]): JourneyItem[] {
  return [...items].sort(
    (a, b) => getJourneyChronologyScore(a) - getJourneyChronologyScore(b),
  );
}

export function formatJourneyDates(item: JourneyItem): string | null {
  const start = item.start.trim();
  const end = item.end?.trim();
  if (start && end) return `${start} – ${end}`;
  if (start) return start;
  if (end) return end;
  return null;
}

export interface CategoryStyle {
  dotBg: string;
  badgeBg: string;
  borderAccent: string;
}

export const CATEGORY_STYLES: Record<JourneyCategory, CategoryStyle> = {
  work: {
    dotBg: 'bg-[var(--color-rose)]',
    badgeBg: 'bg-[var(--bg-chip-blush)]',
    borderAccent: 'border-l-[var(--color-rose)]',
  },
  opensource: {
    dotBg: 'bg-[var(--color-sage)]',
    badgeBg: 'bg-[var(--bg-chip-sage)]',
    borderAccent: 'border-l-[var(--color-deep-sage)]',
  },
  organising: {
    dotBg: 'bg-[var(--color-sun)]',
    badgeBg: 'bg-[var(--bg-chip)]',
    borderAccent: 'border-l-[var(--color-sun)]',
  },
  programs: {
    dotBg: 'bg-[var(--color-blush)]',
    badgeBg: 'bg-[var(--bg-chip-blush)]',
    borderAccent: 'border-l-[var(--color-blush)]',
  },
  communities: {
    dotBg: 'bg-[var(--color-sky)]',
    badgeBg: 'bg-[var(--bg-chip)]',
    borderAccent: 'border-l-[var(--color-sky)]',
  },
  education: {
    dotBg: 'bg-[var(--color-wood)]',
    badgeBg: 'bg-[var(--bg-chip)]',
    borderAccent: 'border-l-[var(--color-wood)]',
  },
};
