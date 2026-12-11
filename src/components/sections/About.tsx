import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ABOUT, PROFILE } from '../../data/content';
import { useAudio, useReducedMotion } from '../../hooks';
import { Button, Chip } from '../ui';
import {
  CurrentlyDeskDoodle,
  DiaryPortrait,
  InterestDoodle,
  PressedCornerFlower,
  RestingPen,
} from './about/DiaryArtwork';

const LINED_PAGE_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(180deg, transparent 0px, transparent 31px, var(--border-subtle) 31px, var(--border-subtle) 32px)',
  backgroundPosition: '0 14px',
};

export default function About() {
  const [page, setPage] = useState<1 | 2>(1);
  const prefersReducedMotion = useReducedMotion();
  const { triggerPageTurnSfx } = useAudio();

  const entrySentences = useMemo(() => {
    const matches = ABOUT.entry.match(/[^.!?]+[.!?]+/g);
    return matches ? matches.map((s) => s.trim()) : [ABOUT.entry];
  }, []);

  const direction = page === 2 ? 1 : -1;

  return (
    <section aria-label="About" className="space-y-4">
      {/* Diary top controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-accent text-2xl text-[var(--text-accent-aa)]">
          Nitya&apos;s Diary · Page {page} of 2
        </p>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            triggerPageTurnSfx();
            setPage((prev) => (prev === 1 ? 2 : 1));
          }}
        >
          {page === 1 ? (
            <>
              <span>Currently note</span>
              <span aria-hidden="true">→</span>
            </>
          ) : (
            <>
              <span aria-hidden="true">←</span>
              <span>Back to diary</span>
            </>
          )}
        </Button>
      </div>

      {/* Open diary binding with ribbon bookmark */}
      <div className="relative pb-6">
        <div className="wood relative rounded-[20px] p-3 sm:p-4">
          <AnimatePresence mode="wait" initial={false}>
            {page === 1 ? (
              <motion.div
                key="diary-page-1"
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
                className="relative grid gap-0.5 overflow-hidden rounded-[14px] border border-[var(--border-paper)] bg-[var(--border-paper)] lg:grid-cols-[1.08fr_10px_1fr]"
              >
                {/* Left Page: Portrait, Greeting & Lined Diary Entry */}
                <div
                  className="paper relative rounded-none rounded-t-[12px] p-6 sm:p-8 lg:rounded-l-[12px] lg:rounded-tr-none"
                  style={LINED_PAGE_STYLE}
                >
                  <PressedCornerFlower className="absolute top-2 left-2 -rotate-12" />

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center gap-4 pl-6 sm:pl-8">
                      <DiaryPortrait />
                      <div>
                        <h3 className="font-accent text-3xl leading-tight font-bold text-[var(--text-primary)]">
                          Dear visitor,
                        </h3>
                        <p className="text-sm font-semibold text-[var(--text-secondary)]">
                          {PROFILE.name}
                        </p>
                      </div>
                    </div>

                    <div className="max-w-[56ch] space-y-3 text-base leading-[2rem] text-[var(--text-primary)]">
                      {entrySentences.map((sentence, idx) =>
                        prefersReducedMotion ? (
                          <p key={idx} className="m-0">
                            {sentence}
                          </p>
                        ) : (
                          <motion.p
                            key={idx}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.38,
                              delay: 0.12 + idx * 0.22,
                              ease: 'easeOut',
                            }}
                            className="m-0"
                          >
                            {sentence}
                          </motion.p>
                        ),
                      )}
                    </div>
                  </div>
                </div>

                {/* Center Spine Crease */}
                <div
                  aria-hidden="true"
                  className="hidden bg-gradient-to-r from-black/15 via-[var(--bg-surface)] to-black/15 lg:block"
                />

                {/* Right Page: Things I love, What I'm like, Quick links & Resting Pen */}
                <div
                  className="paper relative flex flex-col justify-between gap-6 rounded-none rounded-b-[12px] p-6 pb-14 sm:p-8 sm:pb-16 lg:rounded-r-[12px] lg:rounded-bl-none"
                  style={LINED_PAGE_STYLE}
                >
                  <PressedCornerFlower className="absolute top-2 right-2 rotate-90" />

                  <div className="relative z-10 space-y-6">
                    {/* Things I love */}
                    <div className="space-y-3">
                      <h3 className="font-accent text-3xl leading-none font-bold text-[var(--text-primary)]">
                        Things I love
                      </h3>
                      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
                        {ABOUT.interests.map((interest) => (
                          <li
                            key={interest}
                            className="flex items-center gap-2.5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 px-3 py-2 text-base font-semibold text-[var(--text-primary)]"
                          >
                            <InterestDoodle interest={interest} />
                            <span>{interest}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What I'm like */}
                    <div className="space-y-3">
                      <h3 className="font-accent text-3xl leading-none font-bold text-[var(--text-primary)]">
                        What I&apos;m like
                      </h3>
                      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                        {ABOUT.traits.map((trait) => (
                          <li key={trait}>
                            <Chip variant="blush">{trait}</Chip>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quick links */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-[var(--radius-soft)] border border-[var(--border-subtle)] bg-[var(--bg-accent)] px-4 py-2 text-base font-semibold text-[var(--text-on-accent)] no-underline shadow-sm transition-colors hover:bg-[var(--bg-accent-hover)]"
                      >
                        <span>LinkedIn</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-[var(--radius-soft)] border border-[var(--border-paper)] bg-[var(--bg-elevated)] px-4 py-2 text-base font-semibold text-[var(--text-primary)] no-underline shadow-sm transition-colors hover:bg-[var(--bg-chip)]"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Pen resting on the page */}
                  <RestingPen className="absolute right-4 bottom-2.5" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="diary-page-2"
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
                className="relative grid gap-0.5 overflow-hidden rounded-[14px] border border-[var(--border-paper)] bg-[var(--border-paper)] lg:grid-cols-[1fr_10px_1.1fr]"
              >
                {/* Page 2 Left */}
                <div
                  className="paper relative flex flex-col items-center justify-center gap-4 rounded-none rounded-t-[12px] p-6 text-center sm:p-8 lg:rounded-l-[12px] lg:rounded-tr-none"
                  style={LINED_PAGE_STYLE}
                >
                  <PressedCornerFlower className="absolute bottom-2 left-2 -rotate-90" />
                  <CurrentlyDeskDoodle />
                  <h3 className="font-accent text-3xl font-bold text-[var(--text-primary)]">
                    From my desk
                  </h3>
                  <p className="max-w-[34ch] text-base leading-relaxed text-[var(--text-secondary)]">
                    {PROFILE.tagline}
                  </p>
                </div>

                {/* Center Spine Crease */}
                <div
                  aria-hidden="true"
                  className="hidden bg-gradient-to-r from-black/15 via-[var(--bg-surface)] to-black/15 lg:block"
                />

                {/* Page 2 Right: Currently Note */}
                <div
                  className="paper relative space-y-5 rounded-none rounded-b-[12px] p-6 pb-14 sm:p-8 sm:pb-16 lg:rounded-r-[12px] lg:rounded-bl-none"
                  style={LINED_PAGE_STYLE}
                >
                  <h3 className="font-accent text-3xl leading-none font-bold text-[var(--text-primary)]">
                    Currently
                  </h3>

                  <dl className="m-0 max-w-[52ch] space-y-4 text-base leading-relaxed">
                    <div>
                      <dt className="font-accent text-2xl font-bold text-[var(--text-accent-aa)]">
                        Reading
                      </dt>
                      <dd className="m-0 text-[var(--text-primary)]">
                        {ABOUT.currently.reading}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-accent text-2xl font-bold text-[var(--text-accent-aa)]">
                        Building
                      </dt>
                      <dd className="m-0 text-[var(--text-primary)]">
                        {ABOUT.currently.building}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-accent text-2xl font-bold text-[var(--text-accent-aa)]">
                        Listening to
                      </dt>
                      <dd className="m-0 text-[var(--text-primary)]">
                        {ABOUT.currently.listening}
                      </dd>
                    </div>
                  </dl>

                  <p className="max-w-[52ch] border-t border-[var(--border-subtle)] pt-3 text-base text-[var(--text-secondary)]">
                    {ABOUT.currently.note}
                  </p>

                  <RestingPen className="absolute right-4 bottom-2.5" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Ribbon bookmark hanging below the center spine */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 36"
          className="pointer-events-none absolute bottom-0 left-1/2 h-8 w-7 -translate-x-1/2 drop-shadow-sm"
        >
          <path
            d="M4 0 H24 V34 L14 26 L4 34 Z"
            fill="var(--color-rose)"
            stroke="var(--border-paper)"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </section>
  );
}
