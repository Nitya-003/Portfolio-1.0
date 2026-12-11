import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PROFILE, SECTIONS } from '../../data/content';
import type { SectionId, ThemeMode } from '../../data/types';
import { useAudio, useReducedMotion } from '../../hooks';
import { Character } from '../scene/Character';
import { SceneDefs } from '../scene/SceneDefs';
import { WindowView } from '../scene/WindowView';
import { MobileObjectIllustration } from './MobileObjectArt';

export interface MobileHomeProps {
  onSelect: (sectionId: SectionId, triggerEl?: HTMLElement | null) => void;
  theme: ThemeMode;
  manualPaused: boolean;
}

const MOBILE_PETALS = [
  { x: '14%', y: '28%', drift: '28px', duration: '18s', delay: '-2s', rot: '180deg', size: '9px', opacity: 0.38 },
  { x: '38%', y: '54%', drift: '-24px', duration: '21s', delay: '-8s', rot: '-160deg', size: '10px', opacity: 0.34 },
  { x: '66%', y: '22%', drift: '30px', duration: '19s', delay: '-12s', rot: '210deg', size: '9px', opacity: 0.36 },
  { x: '84%', y: '62%', drift: '-22px', duration: '22s', delay: '-5s', rot: '-190deg', size: '10px', opacity: 0.34 },
];

/**
 * Dedicated mobile layout (<768px): compact cropped room banner (window + Nitya
 * waving) and a responsive grid of six >=48px illustrated object cards.
 * Keeps animations lightweight and pauses off-screen animations automatically.
 */
export function MobileHome({
  onSelect,
  theme,
  manualPaused,
}: MobileHomeProps) {
  const { triggerClickSfx } = useAudio();
  const prefersReducedMotion = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined'
      ? document.visibilityState === 'hidden'
      : false,
  );

  const isNight = theme === 'dark';
  const animationsPaused =
    prefersReducedMotion || manualPaused || isTabHidden || !isBannerVisible;

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Pause banner animations when scrolled off-screen
  useEffect(() => {
    const node = bannerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsBannerVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id="main-content"
      tabIndex={-1}
      data-animations={animationsPaused ? 'paused' : 'running'}
      className="watercolor-wash min-h-screen overflow-x-hidden px-3 pt-16 pb-24 focus:outline-none sm:px-5"
    >
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Compact Illustrated Room Banner (Window + Nitya waving) */}
        <section
          ref={bannerRef}
          aria-label="Welcome banner"
          className="paper overflow-hidden rounded-[20px]"
        >
          <div className="relative h-44 w-full overflow-hidden bg-[var(--bg-canvas)] sm:h-52">
            <svg
              viewBox="96 112 520 420"
              preserveAspectRatio="xMidYMid slice"
              className="room-scene-svg block h-full w-full pointer-events-none"
              role="img"
              aria-label="Nitya waving beside her cozy window overlooking green hills"
            >
              <SceneDefs />
              <rect
                x="60"
                y="90"
                width="620"
                height="480"
                fill="url(#wall-gradient)"
              />
              <rect
                x="60"
                y="90"
                width="620"
                height="480"
                fill="url(#sage-leaf-wallpaper)"
              />
              <WindowView isNight={isNight} />
              <Character animationsPaused={animationsPaused} />
            </svg>

            {/* Lighter mobile petals (4 petals, paused when off-screen) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {MOBILE_PETALS.map((petal, idx) => (
                <span
                  key={idx}
                  className="scene-petal"
                  style={
                    {
                      '--p-x': petal.x,
                      '--p-y': petal.y,
                      '--p-drift': petal.drift,
                      '--p-duration': petal.duration,
                      '--p-delay': petal.delay,
                      '--p-rot': petal.rot,
                      '--p-size': petal.size,
                      '--p-opacity': petal.opacity,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>

          {/* Site title & tagline strip */}
          <div className="border-t border-[var(--border-paper)] bg-[var(--bg-surface)] px-4 py-3.5">
            <h1 className="font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              The Little World of Nitya
            </h1>
            <p className="mt-1 text-base leading-snug text-[var(--text-secondary)]">
              {PROFILE.tagline}
            </p>
          </div>
        </section>

        {/* Grid of 6 Large Illustrated Object Cards */}
        <section aria-label="Explore portfolio sections" className="space-y-3">
          <p className="font-accent px-1 text-2xl text-[var(--text-accent-aa)]">
            Pick an object to explore
          </p>

          <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                data-mobile-card={section.id}
                onClick={(event) => {
                  triggerClickSfx();
                  onSelect(section.id, event.currentTarget);
                }}
                className="focus-ring paper flex min-h-[148px] w-full cursor-pointer flex-col justify-between gap-2.5 p-3.5 text-left transition-transform duration-150 active:scale-[0.98]"
              >
                <div className="flex w-full items-start justify-between gap-1.5">
                  <MobileObjectIllustration sectionId={section.id} />
                  <span className="font-accent shrink-0 rounded-full border border-[var(--border-chip)] bg-[var(--bg-chip)] px-2.5 py-0.5 text-base leading-none text-[var(--text-primary)]">
                    {section.objectLabel}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold leading-tight text-[var(--text-primary)]">
                    {section.label}
                  </h2>
                  <p className="text-sm leading-snug text-[var(--text-secondary)]">
                    {section.teaser}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
