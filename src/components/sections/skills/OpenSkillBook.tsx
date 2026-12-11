import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { SkillShelf } from '../../../data/types';
import { Button, Chip } from '../../ui';
import { SkillCategoryIllustration } from './SkillArtwork';

export interface OpenSkillBookProps {
  shelf: SkillShelf;
  currentIndex: number;
  totalCount: number;
  direction: 1 | -1;
  reducedMotion: boolean;
  onBack: () => void;
  onPrevBook: () => void;
  onNextBook: () => void;
}

/**
 * Open two-page book spread showing the category illustration + one-line
 * description on the left page and a real <ul> of skills on the right page.
 * Page transitions use 3D-free horizontal slide + fade (fade-only for reduced motion).
 */
export function OpenSkillBook({
  shelf,
  currentIndex,
  totalCount,
  direction,
  reducedMotion,
  onBack,
  onPrevBook,
  onNextBook,
}: OpenSkillBookProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrevBook();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNextBook();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onNextBook, onPrevBook]);

  return (
    <div className="space-y-4">
      {/* Book navigation controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>Back to shelf</span>
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPrevBook}
            aria-label="Previous skill book"
          >
            <span aria-hidden="true">←</span>
            <span>Prev</span>
          </Button>
          <span className="font-accent text-lg text-[var(--text-secondary)]">
            {currentIndex + 1} / {totalCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onNextBook}
            aria-label="Next skill book"
          >
            <span>Next</span>
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>

      {/* Open book binding + two-page spread (3D-free slide/fade) */}
      <div className="wood rounded-[20px] p-3 sm:p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shelf.id}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * 26 }
            }
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * -26 }
            }
            transition={{
              duration: reducedMotion ? 0.16 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid gap-0.5 overflow-hidden rounded-[14px] border border-[var(--border-paper)] bg-[var(--border-paper)] sm:grid-cols-[1fr_12px_1fr]"
          >
            {/* Left Page: Illustration & One-line Description */}
            <div className="paper flex flex-col items-center justify-center gap-4 rounded-none rounded-t-[12px] p-6 text-center sm:rounded-l-[12px] sm:rounded-tr-none sm:p-8">
              <span className="font-accent text-xl text-[var(--text-accent-aa)]">
                Volume {currentIndex + 1}
              </span>
              <SkillCategoryIllustration shelfId={shelf.id} />
              <div className="space-y-2">
                <h3 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
                  {shelf.title}
                </h3>
                {shelf.description ? (
                  <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                    {shelf.description}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Center Book Spine Crease */}
            <div
              aria-hidden="true"
              className="hidden bg-gradient-to-r from-black/15 via-[var(--bg-surface)] to-black/15 sm:block"
            />

            {/* Right Page: Skills as a real <ul> */}
            <div
              className="paper flex flex-col justify-between gap-5 rounded-none rounded-b-[12px] p-6 sm:rounded-r-[12px] sm:rounded-bl-none sm:p-8"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(180deg, transparent 0px, transparent 35px, var(--border-subtle) 35px, var(--border-subtle) 36px)',
              }}
            >
              <div className="space-y-4">
                <p className="font-accent text-2xl leading-none text-[var(--text-accent-aa)]">
                  What&apos;s inside
                </p>

                <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                  {shelf.items.map((item) => (
                    <li key={item.name}>
                      <Chip variant="sage">{item.name}</Chip>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="font-accent text-right text-lg text-[var(--text-secondary)]">
                {shelf.items.length} tools &amp; topics
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
