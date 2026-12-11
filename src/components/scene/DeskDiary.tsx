import { Hotspot } from './Hotspot';

/** Layer 6: Open diary on the desk with ruled lines, ribbon bookmark, and a pen. */
export function DeskDiary() {
  return (
    <g id="layer-desk-diary">
      <Hotspot sectionId="about">
        <g transform="translate(804 556)">
          {/* Diary shadow */}
          <ellipse
            cx="60"
            cy="48"
            rx="58"
            ry="9"
            fill="var(--color-ink)"
            opacity="0.16"
          />
          {/* Leather cover */}
          <rect
            x="2"
            y="8"
            width="116"
            height="42"
            rx="5"
            fill="var(--color-dark-wood)"
          />
          {/* Left & right open cream pages */}
          <path
            d="M8 10 Q34 5 59 11 V46 Q34 40 8 45 Z"
            fill="var(--color-cream)"
            stroke="var(--border-paper)"
            strokeWidth="1"
          />
          <path
            d="M61 11 Q86 5 112 10 V45 Q86 40 61 46 Z"
            fill="var(--color-paper)"
            stroke="var(--border-paper)"
            strokeWidth="1"
          />
          {/* Center spine fold */}
          <line
            x1="60"
            y1="11"
            x2="60"
            y2="46"
            stroke="var(--color-wood)"
            strokeWidth="2"
          />
          {/* Handwritten ruled ink lines */}
          <g
            stroke="var(--color-ink)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.34"
          >
            <line x1="16" y1="19" x2="50" y2="19" />
            <line x1="16" y1="26" x2="48" y2="26" />
            <line x1="16" y1="33" x2="44" y2="33" />
            <line x1="69" y1="19" x2="103" y2="19" />
            <line x1="69" y1="26" x2="101" y2="26" />
            <line x1="69" y1="33" x2="94" y2="33" />
          </g>
          {/* Ribbon bookmark */}
          <path
            d="M54 45 L51 58 L55 54 L59 58 L59 45 Z"
            fill="var(--color-rose)"
          />
          {/* Fountain pen resting across the diary */}
          <g transform="translate(88 4) rotate(24)">
            <rect
              x="0"
              y="0"
              width="7"
              height="40"
              rx="3"
              fill="var(--color-deep-sage)"
            />
            <polygon points="0,40 7,40 3.5,48" fill="var(--color-sun)" />
            <rect x="1.5" y="4" width="4" height="10" rx="1.5" fill="var(--color-sun)" />
          </g>
        </g>
      </Hotspot>
    </g>
  );
}
