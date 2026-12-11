import {
  useCallback,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import type { SectionId } from '../../data/types';
import { Tag } from '../ui';
import { HOTSPOTS } from './hotspotConfig';
import {
  HotspotContext,
  useHotspotContext,
  useOptionalHotspotContext,
} from './hotspotContext';

interface BookHitRect {
  label: string;
  x1: number;
  x2: number;
  y1: number;
  y2: number;
}

const BOOK_HIT_RECTS: BookHitRect[] = [
  { label: 'CODE', x1: 1168, x2: 1198, y1: 160, y2: 272 },
  { label: 'WEB', x1: 1202, x2: 1230, y1: 166, y2: 272 },
  { label: 'AI/ML', x1: 1234, x2: 1266, y1: 156, y2: 272 },
  { label: 'DATA', x1: 1270, x2: 1300, y1: 170, y2: 272 },
  { label: 'TOOLS', x1: 1316, x2: 1346, y1: 308, y2: 416 },
  { label: 'CS', x1: 1350, x2: 1384, y1: 302, y2: 416 },
  { label: 'NOTES', x1: 1388, x2: 1416, y1: 318, y2: 416 },
];

export interface HotspotProviderProps {
  onSelect: (sectionId: SectionId) => void;
  onInteract?: () => void;
  children: ReactNode;
}

export function HotspotProvider({
  onSelect,
  onInteract,
  children,
}: HotspotProviderProps) {
  const [activeHotspot, setActiveHotspot] = useState<SectionId | null>(null);
  const [hoveredBook, setHoveredBook] = useState<string | null>(null);

  const handleInteract = useCallback(() => {
    onInteract?.();
  }, [onInteract]);

  const handleSelect = useCallback(
    (sectionId: SectionId) => {
      handleInteract();
      onSelect(sectionId);
    },
    [handleInteract, onSelect],
  );

  const value = useMemo(
    () => ({
      activeHotspot,
      setActiveHotspot,
      hoveredBook,
      setHoveredBook,
      onSelect: handleSelect,
      onInteract: handleInteract,
    }),
    [activeHotspot, hoveredBook, handleSelect, handleInteract],
  );

  return (
    <HotspotContext.Provider value={value}>{children}</HotspotContext.Provider>
  );
}

export interface HotspotProps {
  sectionId: SectionId;
  children: ReactNode;
}

/**
 * Wraps an interactive SVG object in its exact visual layer so it lifts and
 * glows warmly when its corresponding button overlay is hovered or focused.
 */
export function Hotspot({ sectionId, children }: HotspotProps) {
  const ctx = useOptionalHotspotContext();
  if (!ctx) {
    return <g data-hotspot={sectionId}>{children}</g>;
  }

  const { activeHotspot, setActiveHotspot, onSelect } = ctx;
  const isActive = activeHotspot === sectionId;

  return (
    <g
      data-hotspot={sectionId}
      data-active={isActive}
      className="hotspot-visual cursor-pointer transition-transform duration-200 ease-out"
      style={{
        transform: isActive ? 'translateY(-6px)' : 'translateY(0px)',
        filter: isActive ? 'url(#hotspot-warm-glow)' : undefined,
      }}
      onMouseEnter={() => {
        setActiveHotspot(sectionId);
      }}
      onMouseLeave={() => {
        setActiveHotspot(null);
      }}
      onClick={() => onSelect(sectionId)}
    >
      {children}
    </g>
  );
}

/**
 * Accessible <button> overlay + floating wooden <Tag> labels rendered inside
 * SVG foreignObject in the exact logical Tab order.
 */
export function HotspotOverlay() {
  const {
    activeHotspot,
    setActiveHotspot,
    setHoveredBook,
    onSelect,
    onInteract,
  } = useHotspotContext();

  const handleSkillsMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    const svgX = 1135 + event.nativeEvent.offsetX;
    const svgY = 115 + event.nativeEvent.offsetY;
    const hit = BOOK_HIT_RECTS.find(
      (b) => svgX >= b.x1 && svgX <= b.x2 && svgY >= b.y1 && svgY <= b.y2,
    );
    setHoveredBook(hit ? hit.label : null);
  };

  return (
    <foreignObject
      x="0"
      y="0"
      width="1600"
      height="1000"
      className="pointer-events-none overflow-visible"
    >
      <div className="relative h-full w-full">
        {HOTSPOTS.map((spot) => {
          const isActive = activeHotspot === spot.sectionId;
          const isSkills = spot.sectionId === 'skills';

          return (
            <div key={spot.sectionId}>
              <button
                type="button"
                data-hotspot-button={spot.sectionId}
                aria-label={spot.ariaLabel}
                onClick={() => onSelect(spot.sectionId)}
                onMouseEnter={() => {
                  setActiveHotspot(spot.sectionId);
                }}
                onMouseMove={isSkills ? handleSkillsMouseMove : undefined}
                onMouseLeave={() => {
                  setActiveHotspot(null);
                  if (isSkills) setHoveredBook(null);
                }}
                onFocus={() => {
                  onInteract();
                  setActiveHotspot(spot.sectionId);
                }}
                onBlur={() => {
                  setActiveHotspot(null);
                }}
                style={{
                  left: `${spot.bounds.x}px`,
                  top: `${spot.bounds.y}px`,
                  width: `${spot.bounds.width}px`,
                  height: `${spot.bounds.height}px`,
                }}
                className="focus-ring pointer-events-auto absolute cursor-pointer rounded-[14px] border-2 border-transparent bg-transparent transition-colors focus-visible:border-[var(--color-deep-sage)]"
              />

              {/* Wooden Tag label shown on hover/focus */}
              <div
                aria-hidden="true"
                style={{
                  left: `${spot.tagOffset.x}px`,
                  top: `${spot.tagOffset.y}px`,
                  transform: `translate(-50%, -50%) scale(${isActive ? 1 : 0.92})`,
                }}
                className={`pointer-events-none absolute z-20 whitespace-nowrap transition-all duration-150 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Tag>{spot.label}</Tag>
              </div>
            </div>
          );
        })}
      </div>
    </foreignObject>
  );
}
