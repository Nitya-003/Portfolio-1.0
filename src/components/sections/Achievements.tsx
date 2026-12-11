import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../../data/content';
import { useReducedMotion } from '../../hooks';
import { Button, Chip } from '../ui';
import { AchievementIllustration } from './achievements/AchievementArtwork';

const POLAROID_ROTATIONS = [
  '-rotate-[3deg]',
  'rotate-[2.5deg]',
  '-rotate-[2deg]',
  'rotate-[3deg]',
  '-rotate-[2.5deg]',
];

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const rootRef = useRef<HTMLElement>(null);
  const savedScrollTopRef = useRef(0);
  const lastOpenedIdRef = useRef<string | null>(null);

  const selectedIndex = useMemo(
    () =>
      selectedId ? ACHIEVEMENTS.findIndex((item) => item.id === selectedId) : -1,
    [selectedId],
  );

  const activeAchievement =
    selectedIndex >= 0 ? ACHIEVEMENTS[selectedIndex] : null;

  const getScrollContainer = useCallback((): HTMLElement | null => {
    return rootRef.current?.closest('[data-panel-scroll]') ?? null;
  }, []);

  const handleOpenMemory = useCallback(
    (id: string) => {
      const scroller = getScrollContainer();
      if (scroller) {
        savedScrollTopRef.current = scroller.scrollTop;
        scroller.scrollTop = 0;
      }
      lastOpenedIdRef.current = id;
      setDirection(1);
      setSelectedId(id);
    },
    [getScrollContainer],
  );

  const handleBackToBoard = useCallback(() => {
    const restoreId = lastOpenedIdRef.current;
    const targetScroll = savedScrollTopRef.current;
    setSelectedId(null);

    window.requestAnimationFrame(() => {
      const scroller = getScrollContainer();
      if (scroller) {
        scroller.scrollTop = targetScroll;
      }
      if (restoreId) {
        const cardBtn = rootRef.current?.querySelector<HTMLElement>(
          `[data-achievement-polaroid="${restoreId}"]`,
        );
        cardBtn?.focus({ preventScroll: true });
      }
    });
  }, [getScrollContainer]);

  const handlePrev = useCallback(() => {
    if (selectedIndex < 0) return;
    setDirection(-1);
    const prevIdx =
      (selectedIndex - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length;
    lastOpenedIdRef.current = ACHIEVEMENTS[prevIdx].id;
    setSelectedId(ACHIEVEMENTS[prevIdx].id);
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex < 0) return;
    setDirection(1);
    const nextIdx = (selectedIndex + 1) % ACHIEVEMENTS.length;
    lastOpenedIdRef.current = ACHIEVEMENTS[nextIdx].id;
    setSelectedId(ACHIEVEMENTS[nextIdx].id);
  }, [selectedIndex]);

  // Arrow keys navigate between photos in the memory card view
  useEffect(() => {
    if (!activeAchievement) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeAchievement, handleNext, handlePrev]);

  return (
    <section ref={rootRef} aria-label="Achievements" className="space-y-5">
      {activeAchievement ? (
        <div className="space-y-5">
          {/* Memory card navigation bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <Button variant="secondary" size="sm" onClick={handleBackToBoard}>
              <span aria-hidden="true">←</span>
              <span>Back to corkboard</span>
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrev}
                aria-label="Previous achievement memory"
              >
                <span aria-hidden="true">←</span>
                <span>Prev</span>
              </Button>
              <span className="font-accent text-lg text-[var(--text-secondary)]">
                {selectedIndex + 1} / {ACHIEVEMENTS.length}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNext}
                aria-label="Next achievement memory"
              >
                <span>Next</span>
                <span aria-hidden="true">→</span>
              </Button>
            </div>
          </div>

          {/* Enlarged Memory Card */}
          <div className="wood rounded-[20px] p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeAchievement.id}
                aria-label={activeAchievement.title}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 24 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -24 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.16 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid items-center gap-6 rounded-[14px] bg-[var(--bg-surface-alt)] p-5 sm:p-7 md:grid-cols-[0.95fr_1.15fr]"
              >
                {/* Large pinned Polaroid */}
                <div className="paper relative mx-auto w-full max-w-[300px] p-4 pb-6 shadow-[var(--shadow-paper)]">
                  {selectedIndex % 2 === 0 ? (
                    <span
                      aria-hidden="true"
                      className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pin absolute -top-2 left-1/2 -translate-x-1/2"
                    />
                  )}

                  <div className="aspect-[4/3] overflow-hidden rounded-[8px] border border-[var(--border-subtle)]">
                    <AchievementIllustration motif={activeAchievement.motif} />
                  </div>

                  <p className="font-accent mt-3 text-center text-2xl leading-snug text-[var(--text-primary)]">
                    {activeAchievement.title}
                  </p>
                  {activeAchievement.year ? (
                    <p className="font-accent mt-1 text-center text-xl text-[var(--text-accent-aa)]">
                      {activeAchievement.year}
                    </p>
                  ) : null}
                </div>

                {/* Memory Note Details */}
                <div className="paper space-y-4 p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-accent text-2xl text-[var(--text-accent-aa)]">
                      Memory #{selectedIndex + 1}
                    </span>
                    {activeAchievement.year ? (
                      <Chip variant="sage">{activeAchievement.year}</Chip>
                    ) : null}
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
                    {activeAchievement.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[var(--text-primary)]">
                    {activeAchievement.description}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-accent text-2xl text-[var(--text-accent-aa)]">
              Pinned moments &amp; milestones
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Click any polaroid to open its memory card
            </p>
          </div>

          {/* Corkboard / Pinboard with string & pinned polaroids */}
          <div className="wood rounded-[20px] p-3 sm:p-4">
            <div
              className="relative overflow-hidden rounded-[14px] border border-black/15 p-5 shadow-[inset_0_4px_16px_rgba(74,63,54,0.18)] sm:p-7"
              style={{
                backgroundColor: 'var(--bg-chip)',
                backgroundImage:
                  'var(--paper-grain-svg), radial-gradient(circle at 20% 25%, rgba(255,255,255,0.16), transparent 55%)',
              }}
            >
              {/* Decorative twine string draped across top of corkboard */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 44"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-3 right-0 left-0 h-10 w-full opacity-55"
              >
                <path
                  d="M0 10 Q200 42 400 16 T800 12"
                  fill="none"
                  stroke="var(--color-dark-wood)"
                  strokeWidth="2.5"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 gap-7 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                {ACHIEVEMENTS.map((item, index) => {
                  const rotationClass =
                    POLAROID_ROTATIONS[index % POLAROID_ROTATIONS.length];
                  const useTape = index % 2 === 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-achievement-polaroid={item.id}
                      onClick={() => handleOpenMemory(item.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') {
                          event.preventDefault();
                          const next =
                            ACHIEVEMENTS[(index + 1) % ACHIEVEMENTS.length];
                          rootRef.current
                            ?.querySelector<HTMLElement>(
                              `[data-achievement-polaroid="${next.id}"]`,
                            )
                            ?.focus();
                        } else if (event.key === 'ArrowLeft') {
                          event.preventDefault();
                          const prev =
                            ACHIEVEMENTS[
                              (index - 1 + ACHIEVEMENTS.length) %
                                ACHIEVEMENTS.length
                            ];
                          rootRef.current
                            ?.querySelector<HTMLElement>(
                              `[data-achievement-polaroid="${prev.id}"]`,
                            )
                            ?.focus();
                        }
                      }}
                      aria-label={`Open memory card: ${item.title}`}
                      className={`focus-ring paper group relative flex h-full w-full cursor-pointer flex-col p-3.5 pb-5 text-left transition-all duration-200 ease-out hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:shadow-[var(--shadow-paper)] focus-visible:z-10 focus-visible:-translate-y-2 focus-visible:rotate-0 focus-visible:shadow-[var(--shadow-paper)] ${rotationClass}`}
                    >
                      {useTape ? (
                        <span
                          aria-hidden="true"
                          className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-2"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="pin absolute -top-2 left-1/2 -translate-x-1/2"
                        />
                      )}

                      <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                        <AchievementIllustration motif={item.motif} />
                      </div>

                      <div className="mt-3 flex flex-1 flex-col justify-between gap-1 px-1">
                        <p className="font-accent text-xl leading-snug text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        {item.year ? (
                          <span className="font-accent text-lg text-[var(--text-accent-aa)]">
                            {item.year}
                          </span>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
