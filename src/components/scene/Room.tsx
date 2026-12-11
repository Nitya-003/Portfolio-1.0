import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { motion } from 'framer-motion';
import type { SectionId, ThemeMode } from '../../data/types';
import { useAudio, useReducedMotion } from '../../hooks';
import { Bookshelf } from './Bookshelf';
import { Character } from './Character';
import { DeskDiary } from './DeskDiary';
import { DeskEnvelope } from './DeskEnvelope';
import { DeskItems } from './DeskItems';
import { HotspotOverlay, HotspotProvider } from './Hotspot';
import { HOTSPOTS } from './hotspotConfig';
import { PhotoWall } from './PhotoWall';
import { RoomDecor } from './RoomDecor';
import { SceneDefs } from './SceneDefs';
import {
  SURPRISES,
  getCozyTimeMessage,
  type SurpriseId,
} from './surprisesConfig';
import { SurprisesOverlay } from './SurprisesOverlay';
import { WallAndFloor } from './WallAndFloor';
import { WindowView } from './WindowView';

export interface RoomProps {
  activeSection: SectionId | null;
  onSelect: (sectionId: SectionId) => void;
  theme: ThemeMode;
  manualPaused: boolean;
}

interface PetalSpec {
  x: string;
  y: string;
  drift: string;
  duration: string;
  delay: string;
  rot: string;
  size: string;
  opacity: number;
}

const SURPRISES_STORAGE_KEY = 'little-world-of-nitya:surprises';

const PETALS: PetalSpec[] = [
  { x: '8vw', y: '24vh', drift: '48px', duration: '17s', delay: '-2s', rot: '220deg', size: '10px', opacity: 0.42 },
  { x: '16vw', y: '62vh', drift: '-36px', duration: '19s', delay: '-7s', rot: '-180deg', size: '12px', opacity: 0.36 },
  { x: '24vw', y: '38vh', drift: '62px', duration: '15s', delay: '-11s', rot: '260deg', size: '9px', opacity: 0.4 },
  { x: '33vw', y: '74vh', drift: '40px', duration: '21s', delay: '-4s', rot: '190deg', size: '11px', opacity: 0.35 },
  { x: '42vw', y: '28vh', drift: '-44px', duration: '18s', delay: '-14s', rot: '-210deg', size: '10px', opacity: 0.44 },
  { x: '51vw', y: '56vh', drift: '54px', duration: '16s', delay: '-6s', rot: '240deg', size: '12px', opacity: 0.38 },
  { x: '60vw', y: '18vh', drift: '-30px', duration: '20s', delay: '-9s', rot: '-250deg', size: '9px', opacity: 0.4 },
  { x: '68vw', y: '68vh', drift: '46px', duration: '17.5s', delay: '-13s', rot: '205deg', size: '11px', opacity: 0.36 },
  { x: '76vw', y: '34vh', drift: '-52px', duration: '19.5s', delay: '-3s', rot: '-195deg', size: '10px', opacity: 0.42 },
  { x: '84vw', y: '52vh', drift: '38px', duration: '16.5s', delay: '-8s', rot: '230deg', size: '12px', opacity: 0.34 },
  { x: '90vw', y: '22vh', drift: '-42px', duration: '22s', delay: '-15s', rot: '-225deg', size: '9px', opacity: 0.38 },
  { x: '95vw', y: '72vh', drift: '32px', duration: '18.5s', delay: '-5s', rot: '175deg', size: '10px', opacity: 0.4 },
];

const DUST_MOTES = [
  { cx: 260, cy: 360, r: 2.3, delay: '0s' },
  { cx: 340, cy: 440, r: 1.9, delay: '-2.2s' },
  { cx: 410, cy: 520, r: 2.6, delay: '-4.8s' },
  { cx: 485, cy: 610, r: 2.1, delay: '-1.5s' },
  { cx: 560, cy: 700, r: 2.4, delay: '-6.1s' },
  { cx: 645, cy: 765, r: 1.8, delay: '-3.4s' },
  { cx: 375, cy: 640, r: 2.2, delay: '-5.2s' },
  { cx: 440, cy: 745, r: 2.0, delay: '-7.3s' },
];

function getZoomOrigin(sectionId: SectionId | null): string {
  if (!sectionId) return '50% 50%';
  const spot = HOTSPOTS.find((h) => h.sectionId === sectionId);
  if (!spot) return '50% 50%';
  const cx = ((spot.bounds.x + spot.bounds.width / 2) / 1600) * 100;
  const cy = ((spot.bounds.y + spot.bounds.height / 2) / 1000) * 100;
  return `${cx.toFixed(1)}% ${cy.toFixed(1)}%`;
}

function readSavedSurprises(): SurpriseId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SURPRISES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set<SurpriseId>(SURPRISES.map((s) => s.id));
    return parsed.filter((id): id is SurpriseId => validIds.has(id));
  } catch {
    return [];
  }
}

/**
 * Full-viewport interactive room scene composed as a single layered 1600x1000
 * inline SVG with hotspots, hidden surprises, and Framer Motion zoom transitions.
 */
export function Room({
  activeSection,
  onSelect,
  theme,
  manualPaused,
}: RoomProps) {
  const { triggerClickSfx } = useAudio();
  const [hasInteracted, setHasInteracted] = useState(false);
  const [lastOrigin, setLastOrigin] = useState('50% 50%');
  const [petalsMounted, setPetalsMounted] = useState(false);
  const [isRoomVisible, setIsRoomVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined'
      ? document.visibilityState === 'hidden'
      : false,
  );
  const roomRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Hidden surprises state
  const [foundSurprises, setFoundSurprises] = useState<SurpriseId[]>(() =>
    readSavedSurprises(),
  );
  const [hoveredSurprise, setHoveredSurprise] = useState<SurpriseId | null>(null);
  const [catStretching, setCatStretching] = useState(false);
  const [flowerBlooms, setFlowerBlooms] = useState(0);
  const [flowerBurstKey, setFlowerBurstKey] = useState<number | null>(null);
  const [clockMessage, setClockMessage] = useState<string | null>(null);
  const [teaActive, setTeaActive] = useState(false);
  const [shootingStarKey, setShootingStarKey] = useState<number | null>(null);
  const [showRugNote, setShowRugNote] = useState(false);
  const [showRewardNote, setShowRewardNote] = useState(false);

  const timersRef = useRef<Record<string, number>>({});

  const isNight = theme === 'dark';
  const isZoomed = activeSection !== null;
  const animationsPaused =
    prefersReducedMotion ||
    manualPaused ||
    isTabHidden ||
    isZoomed ||
    !isRoomVisible;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => setPetalsMounted(true), 120);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const node = roomRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsRoomVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeSection) {
      setLastOrigin(getZoomOrigin(activeSection));
    }
  }, [activeSection]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SURPRISES_STORAGE_KEY,
        JSON.stringify(foundSurprises),
      );
    } catch {
      // Ignore storage write errors.
    }
  }, [foundSurprises]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      Object.values(activeTimers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const scheduleReset = useCallback(
    (key: string, delayMs: number, fn: () => void) => {
      if (timersRef.current[key]) {
        window.clearTimeout(timersRef.current[key]);
      }
      timersRef.current[key] = window.setTimeout(() => {
        delete timersRef.current[key];
        fn();
      }, delayMs);
    },
    [],
  );

  const markInteracted = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const handleHotspotSelect = useCallback(
    (sectionId: SectionId) => {
      triggerClickSfx();
      onSelect(sectionId);
    },
    [onSelect, triggerClickSfx],
  );

  const handleTriggerSurprise = useCallback(
    (id: SurpriseId) => {
      setHasInteracted(true);
      triggerClickSfx();

      setFoundSurprises((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        if (next.length === SURPRISES.length) {
          setShowRewardNote(true);
        }
        return next;
      });

      switch (id) {
        case 'cat':
          setCatStretching(true);
          scheduleReset('cat', 2600, () => setCatStretching(false));
          break;
        case 'flower-pot':
          setFlowerBlooms((prev) => Math.min(3, prev + 1));
          setFlowerBurstKey(Date.now());
          scheduleReset('flower', 950, () => setFlowerBurstKey(null));
          break;
        case 'wall-clock':
          setClockMessage(getCozyTimeMessage());
          scheduleReset('clock', 3200, () => setClockMessage(null));
          break;
        case 'tea-cup':
          setTeaActive(true);
          scheduleReset('tea', 2800, () => setTeaActive(false));
          break;
        case 'night-sky':
          setShootingStarKey(Date.now());
          scheduleReset('star', 1150, () => setShootingStarKey(null));
          break;
        case 'rug-note':
          setShowRugNote(true);
          scheduleReset('rug', 3200, () => setShowRugNote(false));
          break;
      }
    },
    [scheduleReset, triggerClickSfx],
  );

  const foundCount = foundSurprises.length;
  const allFound = foundCount === SURPRISES.length;

  return (
    <div
      ref={roomRef}
      id="main-content"
      tabIndex={-1}
      className="room-scene-root relative h-screen w-screen overflow-hidden bg-[var(--bg-canvas)] select-none focus:outline-none"
      data-animations={manualPaused || !isRoomVisible ? 'paused' : 'running'}
      data-tab-hidden={isTabHidden ? 'true' : 'false'}
      onPointerDown={markInteracted}
    >
      <motion.div
        className="h-full w-full"
        style={{ transformOrigin: lastOrigin }}
        animate={
          prefersReducedMotion
            ? { scale: 1 }
            : {
                scale: isZoomed ? 1.15 : 1,
                filter: isZoomed ? 'blur(4px)' : 'blur(0px)',
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <HotspotProvider onSelect={handleHotspotSelect} onInteract={markInteracted}>
          <svg
            viewBox="0 0 1600 1000"
            preserveAspectRatio="xMidYMid slice"
            className="room-scene-svg block h-full w-full"
            role="img"
            aria-label="Nitya's cozy study room with interactive objects"
          >
            <SceneDefs />

            {/* Layers 1 to 9, back to front */}
            <WallAndFloor
              showRugNote={showRugNote}
              isRugNoteHovered={hoveredSurprise === 'rug-note'}
            />
            <WindowView
              isNight={isNight}
              shootingStarKey={shootingStarKey}
              isMoonHovered={hoveredSurprise === 'night-sky'}
            />
            <PhotoWall />
            <Bookshelf />
            <DeskItems
              isNight={isNight}
              teaActive={teaActive}
              isTeaHovered={hoveredSurprise === 'tea-cup'}
            />
            <DeskDiary />
            <DeskEnvelope />
            <RoomDecor
              catStretching={catStretching}
              isCatHovered={hoveredSurprise === 'cat'}
              flowerBlooms={flowerBlooms}
              flowerBurstKey={flowerBurstKey}
              isFlowerHovered={hoveredSurprise === 'flower-pot'}
              clockMessage={clockMessage}
              isClockHovered={hoveredSurprise === 'wall-clock'}
            />
            <Character animationsPaused={animationsPaused} />

            {/* Soft Day sunbeam + floating dust motes from the window */}
            <g
              id="window-sunbeam"
              pointerEvents="none"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 0 : 1 }}
            >
              <polygon
                points="130,145 425,145 940,950 320,950"
                fill="url(#sunbeam-gradient)"
              />
              {DUST_MOTES.map((mote, index) => (
                <circle
                  key={index}
                  cx={mote.cx}
                  cy={mote.cy}
                  r={mote.r}
                  fill="var(--color-cream)"
                  className="anim-dust-mote"
                  style={{ animationDelay: mote.delay }}
                />
              ))}
            </g>

            {/* Subtle night ambient vignette */}
            <rect
              x="0"
              y="0"
              width="1600"
              height="1000"
              fill="#14192D"
              pointerEvents="none"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 0.22 : 0 }}
            />

            {/* Accessible <button> overlays + wooden Tag labels in Tab order */}
            <HotspotOverlay />

            {/* Hidden decorative surprise buttons */}
            <SurprisesOverlay
              isNight={isNight}
              onTriggerSurprise={handleTriggerSurprise}
              onHoverSurprise={setHoveredSurprise}
            />
          </svg>
        </HotspotProvider>

        {/* Pure-CSS drifting petals (Day) / floating fireflies (Night), deferred past initial paint */}
        {petalsMounted ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {PETALS.map((petal, index) => (
              <span
                key={index}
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
        ) : null}
      </motion.div>

      {/* Subtle paper-grain texture overlay across the scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.11] mix-blend-soft-light"
        style={{
          backgroundImage: 'var(--paper-grain-svg)',
          backgroundSize: '220px 220px',
        }}
      />

      {/* Optional subtle surprises discovery counter & completion reward */}
      {foundCount > 0 && !isZoomed ? (
        <div className="fixed bottom-4 left-4 z-20 flex flex-col items-start gap-2">
          {showRewardNote && allFound ? (
            <div
              role="status"
              className="paper max-w-xs space-y-1.5 rounded-[14px] p-3.5 text-sm text-[var(--text-primary)] shadow-[var(--shadow-paper)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-accent text-xl font-bold text-[var(--text-accent-aa)]">
                  Room Explorer!
                </p>
                <button
                  type="button"
                  onClick={() => setShowRewardNote(false)}
                  aria-label="Dismiss surprise reward note"
                  className="focus-ring cursor-pointer rounded-full px-2 py-0.5 text-xs font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-chip)]"
                >
                  ✕
                </button>
              </div>
              <p className="leading-snug text-[var(--text-secondary)]">
                You found all 6 cozy secrets in Nitya&apos;s room. Thanks for
                exploring every corner!
              </p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => {
              if (allFound) setShowRewardNote((prev) => !prev);
            }}
            aria-label={
              allFound
                ? 'All 6 hidden surprises found. Toggle reward note.'
                : `${foundCount} of ${SURPRISES.length} hidden surprises found`
            }
            className="focus-ring paper inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold text-[var(--text-primary)] shadow-[var(--shadow-soft)]"
          >
            <span aria-hidden="true">{allFound ? '🌸' : '✨'}</span>
            <span className="font-accent text-lg leading-none">
              {foundCount} / {SURPRISES.length} found
            </span>
          </button>
        </div>
      ) : null}

      {/* First-load hand-lettered hint that fades after first interaction or when a section opens */}
      <div
        aria-hidden={hasInteracted || isZoomed}
        className={`pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 transition-opacity duration-500 ${
          hasInteracted || isZoomed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="paper font-accent rounded-full px-5 py-2 text-2xl leading-none text-[var(--text-primary)]">
          Click anything in the room
        </p>
      </div>
    </div>
  );
}
