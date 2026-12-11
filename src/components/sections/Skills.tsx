import { useCallback, useMemo, useRef, useState } from 'react';
import { SKILLS } from '../../data/content';
import { useAudio, useMediaQuery, useReducedMotion } from '../../hooks';
import { Chip } from '../ui';
import { OpenSkillBook } from './skills/OpenSkillBook';
import { SkillCategoryIllustration } from './skills/SkillArtwork';
import { getBookSpineVisual } from './skills/skillStyles';

export default function Skills() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const prefersReducedMotion = useReducedMotion();
  const { triggerPageTurnSfx } = useAudio();
  const [selectedShelfId, setSelectedShelfId] = useState<string | null>(null);
  const [turnDirection, setTurnDirection] = useState<1 | -1>(1);
  const lastShelfIdRef = useRef<string | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  const selectedIndex = useMemo(
    () =>
      selectedShelfId
        ? SKILLS.findIndex((shelf) => shelf.id === selectedShelfId)
        : -1,
    [selectedShelfId],
  );

  const activeShelf = selectedIndex >= 0 ? SKILLS[selectedIndex] : null;

  const handleOpenBook = useCallback(
    (shelfId: string) => {
      triggerPageTurnSfx();
      lastShelfIdRef.current = shelfId;
      setTurnDirection(1);
      setSelectedShelfId(shelfId);
    },
    [triggerPageTurnSfx],
  );

  const handleBackToShelf = useCallback(() => {
    const restoreId = lastShelfIdRef.current;
    setSelectedShelfId(null);

    if (restoreId) {
      window.requestAnimationFrame(() => {
        const bookButton = containerRef.current?.querySelector<HTMLElement>(
          `[data-skill-book="${restoreId}"]`,
        );
        bookButton?.focus();
      });
    }
  }, []);

  const handlePrevBook = useCallback(() => {
    if (selectedIndex < 0) return;
    triggerPageTurnSfx();
    setTurnDirection(-1);
    const nextIdx = (selectedIndex - 1 + SKILLS.length) % SKILLS.length;
    lastShelfIdRef.current = SKILLS[nextIdx].id;
    setSelectedShelfId(SKILLS[nextIdx].id);
  }, [selectedIndex, triggerPageTurnSfx]);

  const handleNextBook = useCallback(() => {
    if (selectedIndex < 0) return;
    triggerPageTurnSfx();
    setTurnDirection(1);
    const nextIdx = (selectedIndex + 1) % SKILLS.length;
    lastShelfIdRef.current = SKILLS[nextIdx].id;
    setSelectedShelfId(SKILLS[nextIdx].id);
  }, [selectedIndex, triggerPageTurnSfx]);

  // Mobile layout: vertical list of tappable spines that expand into cards
  if (isMobile) {
    return (
      <section ref={containerRef} aria-label="Skills" className="space-y-3">
        <p className="font-accent text-xl text-[var(--text-secondary)]">
          Tap any book spine to open its pages
        </p>

        <div className="wood space-y-3 rounded-[18px] p-3">
          {SKILLS.map((shelf) => {
            const isExpanded = selectedShelfId === shelf.id;
            const visual = getBookSpineVisual(shelf.id);
            const cardId = `skill-card-${shelf.id}`;

            return (
              <div key={shelf.id} className="space-y-2">
                <button
                  type="button"
                  data-skill-book={shelf.id}
                  aria-expanded={isExpanded}
                  aria-controls={cardId}
                  onClick={() =>
                    setSelectedShelfId((prev) =>
                      prev === shelf.id ? null : shelf.id,
                    )
                  }
                  style={visual.style}
                  className="focus-ring flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-black/15 px-4 py-3 text-left shadow-sm transition-transform duration-150 active:scale-[0.99]"
                >
                  <span
                    className="font-heading text-lg font-bold tracking-wide"
                    style={{ textShadow: '0 1px 0 rgba(255,255,255,0.18)' }}
                  >
                    {shelf.title}
                  </span>
                  <span className="font-accent text-lg leading-none opacity-85">
                    {shelf.items.length} items {isExpanded ? '−' : '+'}
                  </span>
                </button>

                {isExpanded ? (
                  <div
                    id={cardId}
                    className="paper space-y-4 rounded-[12px] p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-24 shrink-0">
                        <SkillCategoryIllustration shelfId={shelf.id} />
                      </div>
                      {shelf.description ? (
                        <p className="text-base leading-snug text-[var(--text-secondary)]">
                          {shelf.description}
                        </p>
                      ) : null}
                    </div>

                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {shelf.items.map((item) => (
                        <li key={item.name}>
                          <Chip variant="sage">{item.name}</Chip>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // Desktop / Tablet layout: illustrated standing bookshelf -> open two-page book
  return (
    <section ref={containerRef} aria-label="Skills" className="space-y-5">
      {activeShelf ? (
        <OpenSkillBook
          shelf={activeShelf}
          currentIndex={selectedIndex}
          totalCount={SKILLS.length}
          direction={turnDirection}
          reducedMotion={prefersReducedMotion}
          onBack={handleBackToShelf}
          onPrevBook={handlePrevBook}
          onNextBook={handleNextBook}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-accent text-2xl text-[var(--text-accent-aa)]">
              Pick a volume from Nitya&apos;s bookshelf
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Hover to slide a book out · Click to read
            </p>
          </div>

          {/* Illustrated Wooden Bookshelf */}
          <div className="wood rounded-[20px] p-4 sm:p-6">
            {/* Recessed interior shelf bay */}
            <div className="rounded-[12px] border border-black/20 bg-black/25 px-4 pt-10 pb-0 shadow-[inset_0_8px_20px_rgba(0,0,0,0.28)] sm:px-6">
              <div className="grid grid-cols-3 items-end gap-3 sm:grid-cols-6 sm:gap-4">
                {SKILLS.map((shelf, index) => {
                  const visual = getBookSpineVisual(shelf.id);
                  const isOpen = selectedShelfId === shelf.id;

                  return (
                    <button
                      key={shelf.id}
                      type="button"
                      data-skill-book={shelf.id}
                      aria-expanded={isOpen}
                      aria-label={`Open ${shelf.title} book (${shelf.items.length} skills)`}
                      onClick={() => handleOpenBook(shelf.id)}
                      style={visual.style}
                      className={`focus-ring group relative flex h-[200px] w-full cursor-pointer flex-col items-center justify-between rounded-t-[8px] border border-b-0 border-black/20 px-2 py-4 shadow-[2px_0_8px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out hover:-translate-y-4 focus-visible:-translate-y-4 ${visual.heightClass}`}
                    >
                      {/* Top decorative embossed spine band */}
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-full rounded-[2px]"
                        style={{ backgroundColor: visual.bandAccent }}
                      />

                      {/* Embossed spine title */}
                      <span
                        className="font-heading flex flex-1 items-center justify-center px-1 text-center text-base leading-tight font-bold tracking-wide [writing-mode:vertical-rl] rotate-180 sm:text-lg"
                        style={{
                          textShadow:
                            '0 1px 0 rgba(255,255,255,0.22), 0 -1px 0 rgba(0,0,0,0.18)',
                        }}
                      >
                        {shelf.title}
                      </span>

                      {/* Bottom decorative band + volume number */}
                      <div className="flex w-full flex-col items-center gap-1.5">
                        <span className="font-accent text-base leading-none opacity-85">
                          Vol. {index + 1}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-2 w-full rounded-[2px]"
                          style={{ backgroundColor: visual.bandAccent }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Solid wooden shelf ledge */}
            <div
              aria-hidden="true"
              className="mt-0 h-5 rounded-b-[10px] border-t border-white/15 bg-black/15"
            />
          </div>
        </>
      )}
    </section>
  );
}
