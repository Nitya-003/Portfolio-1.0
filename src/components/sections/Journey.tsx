import { useMemo, useState } from 'react';
import { JOURNEY, JOURNEY_CATEGORIES } from '../../data/content';
import type { JourneyCategory } from '../../data/types';
import { useReducedMotion } from '../../hooks';
import {
  CategoryFlowerIcon,
  CountrysideBackdrop,
  HorizonSignpost,
} from './journey/JourneyArtwork';
import { JourneyCard } from './journey/JourneyCard';
import {
  CATEGORY_STYLES,
  sortJourneyChronologically,
} from './journey/journeyHelpers';

const CATEGORY_ORDER: JourneyCategory[] = [
  'work',
  'opensource',
  'organising',
  'programs',
  'communities',
  'education',
];

export default function Journey() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<
    JourneyCategory | 'all'
  >('all');

  const chronologicalItems = useMemo(
    () => sortJourneyChronologically(JOURNEY),
    [],
  );

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'all') {
      return chronologicalItems;
    }
    return chronologicalItems.filter(
      (item) => item.category === selectedCategory,
    );
  }, [chronologicalItems, selectedCategory]);

  return (
    <section aria-label="Journey" className="space-y-5">
      {/* Category Filter Chips */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter journey milestones by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'border-transparent bg-[var(--bg-accent)] text-[var(--text-on-accent)] shadow-sm'
                : 'border-[var(--border-chip)] bg-[var(--bg-chip)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
            }`}
          >
            <span>All</span>
          </button>

          {CATEGORY_ORDER.map((category) => {
            const isSelected = selectedCategory === category;
            const style = CATEGORY_STYLES[category];
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-transparent bg-[var(--bg-accent)] text-[var(--text-on-accent)] shadow-sm'
                    : `border-[var(--border-chip)] ${style.badgeBg} text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]`
                }`}
              >
                <CategoryFlowerIcon category={category} className="h-4 w-4" />
                <span>{JOURNEY_CATEGORIES[category]}</span>
              </button>
            );
          })}
        </div>

        <p className="font-accent text-xl text-[var(--text-secondary)]">
          {visibleItems.length} milestones
        </p>
      </div>

      {/* Illustrated Countryside Horizon & Winding Path */}
      <div className="watercolor-wash relative overflow-hidden rounded-[20px] border border-[var(--border-paper)] px-4 py-7 sm:px-7 sm:py-9">
        {/* Desktop/Tablet winding countryside hills backdrop */}
        <div className="hidden md:block">
          <CountrysideBackdrop />
        </div>

        {/* Mobile simplified vertical path spine */}
        <div
          aria-hidden="true"
          className="absolute top-28 bottom-10 left-[33px] w-1.5 rounded-full bg-[var(--color-sage)]/55 md:hidden"
        />

        {/* Real <ol> rendered bottom (earliest 2021) to top (now/future signpost) */}
        <ol className="relative z-10 m-0 flex list-none flex-col-reverse gap-6 p-0 md:gap-7">
          {visibleItems.map((item, index) => (
            <JourneyCard
              key={`${selectedCategory}-${item.id}`}
              item={item}
              align={index % 2 === 0 ? 'left' : 'right'}
              reducedMotion={prefersReducedMotion}
            />
          ))}

          {/* Chronologically final milestone, visually perched at the top horizon */}
          <li className="pb-2">
            <HorizonSignpost />
          </li>
        </ol>

        {/* Bottom 2021 trailhead marker */}
        <div className="relative z-10 mt-6 flex justify-center">
          <span className="paper font-accent rounded-full px-4 py-1 text-xl text-[var(--text-secondary)]">
            Where the path began · 2021
          </span>
        </div>
      </div>
    </section>
  );
}
