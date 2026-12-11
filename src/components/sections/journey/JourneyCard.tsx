import { useEffect, useRef, useState } from 'react';
import { JOURNEY_CATEGORIES } from '../../../data/content';
import type { JourneyItem } from '../../../data/types';
import { CategoryFlowerIcon } from './JourneyArtwork';
import { CATEGORY_STYLES, formatJourneyDates } from './journeyHelpers';

export interface JourneyCardProps {
  item: JourneyItem;
  align: 'left' | 'right';
  reducedMotion: boolean;
}

/**
 * Milestone card rendered as an <li> inside <ol> with IntersectionObserver
 * scroll-driven fade/slide reveal (instant for reduced motion).
 */
export function JourneyCard({
  item,
  align,
  reducedMotion,
}: JourneyCardProps) {
  const itemRef = useRef<HTMLLIElement>(null);
  const [isVisible, setIsVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || isVisible) return;
    const node = itemRef.current;
    if (!node) return;

    const scrollRoot = node.closest('[data-panel-scroll]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        root: scrollRoot,
        threshold: 0.1,
        rootMargin: '0px 0px -16px 0px',
      },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [isVisible, reducedMotion]);

  const dateText = formatJourneyDates(item);
  const style = CATEGORY_STYLES[item.category];
  const categoryLabel = JOURNEY_CATEGORIES[item.category];

  return (
    <li
      ref={itemRef}
      className={`relative flex items-start gap-4 md:gap-0 ${
        align === 'left'
          ? 'md:w-[46%] md:self-start md:pr-4'
          : 'md:w-[46%] md:self-end md:pl-4'
      }`}
    >
      {/* Mobile timeline flower marker on the left vertical spine */}
      <span
        aria-hidden="true"
        className={`relative z-10 mt-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-paper)] bg-[var(--bg-elevated)] shadow-sm md:hidden`}
      >
        <CategoryFlowerIcon category={item.category} className="h-5 w-5" />
      </span>

      {/* Desktop center path marker connecting card to winding trail */}
      <span
        aria-hidden="true"
        className={`hidden md:flex ${
          align === 'left' ? '-right-[45px]' : '-left-[45px]'
        } absolute top-5 z-10 h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--border-paper)] bg-[var(--bg-elevated)] shadow-sm`}
      >
        <CategoryFlowerIcon category={item.category} className="h-5 w-5" />
      </span>

      {/* Parchment milestone card */}
      <article
        className={`paper w-full border-l-4 p-4 sm:p-5 ${style.borderAccent} transition-all duration-400 ease-out ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border-chip)] px-2.5 py-0.5 text-xs font-bold text-[var(--text-primary)] ${style.badgeBg}`}
          >
            <CategoryFlowerIcon category={item.category} className="h-4 w-4" />
            <span>{categoryLabel}</span>
          </span>

          {dateText ? (
            <span className="font-accent text-lg leading-none font-bold text-[var(--text-accent-aa)]">
              {dateText}
            </span>
          ) : null}
        </div>

        <h3 className="font-heading mt-2.5 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
          {item.title}
        </h3>

        <p className="mt-0.5 text-base font-semibold text-[var(--text-secondary)]">
          {item.org}
        </p>

        {item.description ? (
          <p className="mt-2 text-base leading-relaxed text-[var(--text-primary)]">
            {item.description}
          </p>
        ) : null}

        {item.link ? (
          <div className="mt-3">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--radius-soft)] border border-[var(--border-subtle)] bg-[var(--bg-accent)] px-3.5 py-1.5 text-sm font-bold text-[var(--text-on-accent)] no-underline shadow-sm transition-colors hover:bg-[var(--bg-accent-hover)]"
            >
              <span>Read my article</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ) : null}
      </article>
    </li>
  );
}
