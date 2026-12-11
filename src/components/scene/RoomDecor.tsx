import type { CSSProperties } from 'react';

export interface RoomDecorProps {
  catStretching?: boolean;
  isCatHovered?: boolean;
  flowerBlooms?: number;
  flowerBurstKey?: number | null;
  isFlowerHovered?: boolean;
  clockMessage?: string | null;
  isClockHovered?: boolean;
}

const PETAL_BURST_OFFSETS = [
  { bx: '-28px', by: '-34px', color: 'var(--color-rose)' },
  { bx: '24px', by: '-38px', color: 'var(--color-sun)' },
  { bx: '-36px', by: '-12px', color: 'var(--color-blush)' },
  { bx: '34px', by: '-14px', color: 'var(--color-rose)' },
  { bx: '0px', by: '-44px', color: 'var(--color-sun)' },
  { bx: '14px', by: '-26px', color: 'var(--color-blush)' },
];

/**
 * Layer 8: Room decor — hanging plant, floor flower pots (with clickable bloom + burst),
 * wall clock (with local time message), and sleeping cat (stretches + purr on click).
 */
export function RoomDecor({
  catStretching = false,
  isCatHovered = false,
  flowerBlooms = 0,
  flowerBurstKey = null,
  isFlowerHovered = false,
  clockMessage = null,
  isClockHovered = false,
}: RoomDecorProps) {
  return (
    <g id="layer-room-decor">
      {/* Hanging plant on upper left */}
      <g id="hanging-plant" transform="translate(52 0)">
        <g className="anim-sway-top">
          <line
            x1="36"
            y1="0"
            x2="36"
            y2="120"
            stroke="var(--color-wood)"
            strokeWidth="2.5"
          />
          <line
            x1="36"
            y1="120"
            x2="16"
            y2="168"
            stroke="var(--color-wood)"
            strokeWidth="2"
          />
          <line
            x1="36"
            y1="120"
            x2="56"
            y2="168"
            stroke="var(--color-wood)"
            strokeWidth="2"
          />
          <path
            d="M12 168 H60 L54 202 C44 210 28 210 18 202 Z"
            fill="var(--color-paper)"
            stroke="var(--color-wood)"
            strokeWidth="2"
          />
          <path
            d="M22 170 C10 198 6 232 14 268"
            fill="none"
            stroke="var(--color-deep-sage)"
            strokeWidth="2.4"
          />
          <path
            d="M36 172 C34 212 40 246 32 284"
            fill="none"
            stroke="var(--color-sage)"
            strokeWidth="2.4"
          />
          <path
            d="M50 170 C62 198 66 226 56 258"
            fill="none"
            stroke="var(--color-deep-sage)"
            strokeWidth="2.4"
          />
          <g fill="var(--color-sage)">
            <ellipse cx="14" cy="202" rx="7" ry="4" transform="rotate(-24 14 202)" />
            <ellipse cx="10" cy="234" rx="7" ry="4" transform="rotate(18 10 234)" />
            <ellipse cx="14" cy="264" rx="6" ry="3.5" transform="rotate(-12 14 264)" />
            <ellipse cx="36" cy="214" rx="7" ry="4" transform="rotate(22 36 214)" />
            <ellipse cx="35" cy="248" rx="7" ry="4" transform="rotate(-18 35 248)" />
            <ellipse cx="32" cy="282" rx="6" ry="3.5" />
            <ellipse cx="58" cy="204" rx="7" ry="4" transform="rotate(24 58 204)" />
            <ellipse cx="60" cy="236" rx="6.5" ry="3.5" transform="rotate(-20 60 236)" />
          </g>
          <ellipse cx="26" cy="162" rx="14" ry="8" fill="var(--color-deep-sage)" />
          <ellipse cx="44" cy="160" rx="14" ry="9" fill="var(--color-sage)" />
        </g>
      </g>

      {/* Round wooden wall clock (clickable surprise) */}
      <g
        id="wall-clock"
        transform={`translate(1038 ${isClockHovered ? 192 : 196})`}
        filter={isClockHovered ? 'url(#hotspot-warm-glow)' : 'url(#soft-shadow)'}
        className="transition-transform duration-150"
      >
        <circle
          cx="0"
          cy="0"
          r="46"
          fill="var(--color-cream)"
          stroke="var(--color-wood)"
          strokeWidth="8"
        />
        <circle
          cx="0"
          cy="0"
          r="38"
          fill="none"
          stroke="var(--color-paper)"
          strokeWidth="2"
        />
        <g stroke="var(--color-ink)" strokeWidth="2.2" strokeLinecap="round" opacity="0.55">
          <line x1="0" y1="-31" x2="0" y2="-26" />
          <line x1="31" y1="0" x2="26" y2="0" />
          <line x1="0" y1="31" x2="0" y2="26" />
          <line x1="-31" y1="0" x2="-26" y2="0" />
        </g>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-20"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="0"
          x2="16"
          y2="10"
          stroke="var(--color-deep-sage)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="4" fill="var(--color-rose)" />

        {clockMessage ? (
          <g transform="translate(-108 58)" filter="url(#soft-shadow)">
            <rect
              x="0"
              y="0"
              width="216"
              height="38"
              rx="12"
              fill="var(--bg-surface)"
              stroke="var(--border-paper)"
              strokeWidth="1.8"
            />
            <text
              x="108"
              y="24"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontFamily="var(--font-accent)"
              fontSize="20"
              fontWeight="700"
            >
              {clockMessage}
            </text>
          </g>
        ) : null}
      </g>

      {/* Left floor flower pot (clickable surprise: grows flowers + petal burst) */}
      <g
        id="floor-pot-left"
        transform={`translate(168 ${isFlowerHovered ? 537 : 542})`}
        filter={isFlowerHovered ? 'url(#hotspot-warm-glow)' : 'url(#soft-shadow)'}
        className="transition-transform duration-150"
      >
        <g className="anim-sway-bottom anim-sway-phase-3">
          <path
            d="M52 100 C24 68 8 34 26 16 C44 26 50 64 52 100 Z"
            fill="var(--color-sage)"
          />
          <path
            d="M52 100 C46 58 50 12 68 8 C78 28 68 68 52 100 Z"
            fill="var(--color-deep-sage)"
          />
          <path
            d="M52 100 C74 72 96 42 86 24 C68 28 58 64 52 100 Z"
            fill="var(--color-sage)"
          />
          <path
            d="M52 100 C22 86 4 64 12 48 C28 54 40 76 52 100 Z"
            fill="var(--color-deep-sage)"
          />

          {/* Grown blossoms when watered */}
          {flowerBlooms >= 1 ? (
            <g transform="translate(26 18)">
              <circle cx="-5" cy="0" r="5" fill="var(--color-blush)" />
              <circle cx="5" cy="0" r="5" fill="var(--color-blush)" />
              <circle cx="0" cy="-5" r="5" fill="var(--color-rose)" />
              <circle cx="0" cy="5" r="5" fill="var(--color-rose)" />
              <circle cx="0" cy="0" r="3.5" fill="var(--color-sun)" />
            </g>
          ) : null}
          {flowerBlooms >= 2 ? (
            <g transform="translate(68 12)">
              <circle cx="-5" cy="0" r="5" fill="var(--color-sun)" />
              <circle cx="5" cy="0" r="5" fill="var(--color-sun)" />
              <circle cx="0" cy="-5" r="5" fill="var(--color-cream)" />
              <circle cx="0" cy="5" r="5" fill="var(--color-cream)" />
              <circle cx="0" cy="0" r="3.5" fill="var(--color-rose)" />
            </g>
          ) : null}
          {flowerBlooms >= 3 ? (
            <g transform="translate(84 28)">
              <circle cx="-4" cy="0" r="4.5" fill="var(--color-rose)" />
              <circle cx="4" cy="0" r="4.5" fill="var(--color-rose)" />
              <circle cx="0" cy="-4" r="4.5" fill="var(--color-blush)" />
              <circle cx="0" cy="4" r="4.5" fill="var(--color-blush)" />
              <circle cx="0" cy="0" r="3" fill="var(--color-sun)" />
            </g>
          ) : null}
        </g>

        {/* Petal burst animation */}
        {flowerBurstKey ? (
          <g key={flowerBurstKey} transform="translate(52 34)">
            {PETAL_BURST_OFFSETS.map((p, idx) => (
              <ellipse
                key={idx}
                cx="0"
                cy="0"
                rx="5"
                ry="3"
                fill={p.color}
                className="anim-petal-burst"
                style={{ '--bx': p.bx, '--by': p.by } as CSSProperties}
              />
            ))}
          </g>
        ) : null}

        <path d="M22 98 H82 L74 166 H30 Z" fill="var(--color-rose)" />
        <rect x="16" y="90" width="72" height="14" rx="5" fill="var(--color-blush)" />
      </g>

      {/* Right floor plant near bookshelf */}
      <g id="floor-pot-right" transform="translate(1078 606)" filter="url(#soft-shadow)">
        <g className="anim-sway-bottom anim-sway-phase-4">
          <path
            d="M32 54 C14 34 8 12 22 4 C34 12 34 34 32 54 Z"
            fill="var(--color-deep-sage)"
          />
          <path
            d="M32 54 C46 30 58 10 46 2 C34 12 32 34 32 54 Z"
            fill="var(--color-sage)"
          />
        </g>
        <path d="M14 54 H50 L45 96 H19 Z" fill="var(--color-wood)" />
        <rect x="10" y="48" width="44" height="9" rx="3" fill="var(--color-paper)" />
      </g>

      {/* Original sleeping cat curled on the rug (stretches + purr speech bubble on click) */}
      <g
        id="sleeping-cat"
        transform={`translate(842 ${isCatHovered ? 814 : 818})`}
        className="transition-transform duration-200"
        style={{
          filter: isCatHovered ? 'url(#hotspot-warm-glow)' : undefined,
        }}
      >
        <g
          style={{
            transformOrigin: '54px 52px',
            transform: catStretching ? 'scale(1.09, 0.91)' : 'scale(1, 1)',
            transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <ellipse
            cx="54"
            cy="56"
            rx="54"
            ry="13"
            fill="var(--color-ink)"
            opacity="0.16"
          />
          <path
            d={
              catStretching
                ? 'M92 38 C118 22 120 44 102 52 C84 58 64 56 46 54'
                : 'M92 42 C112 38 114 58 92 60 C72 62 56 58 46 54'
            }
            fill="none"
            stroke="var(--color-sun)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <g className="anim-cat-belly">
            <ellipse cx="56" cy="40" rx="42" ry="24" fill="var(--color-paper)" />
            <path
              d="M36 20 C56 14 78 20 86 36 C72 44 50 42 36 20 Z"
              fill="var(--color-sun)"
              opacity="0.78"
            />
          </g>
          <circle cx="28" cy="34" r="20" fill="var(--color-cream)" />
          <polygon points="14,21 16,5 28,16" fill="var(--color-sun)" />
          <polygon points="30,15 41,4 44,20" fill="var(--color-paper)" />
          <polygon points="16,18 17,9 24,16" fill="var(--color-blush)" />
          <path
            d="M18 33 Q22 37 26 33 M30 33 Q34 37 38 33"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="28" cy="39" r="2" fill="var(--color-rose)" />
          <ellipse cx="16" cy="38" rx="3.5" ry="2" fill="var(--color-blush)" />
          <ellipse cx="40" cy="38" rx="3.5" ry="2" fill="var(--color-blush)" />
          <ellipse cx="26" cy="52" rx="10" ry="6" fill="var(--color-cream)" />
        </g>

        {/* "purr" speech bubble */}
        {catStretching ? (
          <g transform="translate(8 -44)" filter="url(#soft-shadow)">
            <rect
              x="0"
              y="0"
              width="76"
              height="32"
              rx="14"
              fill="var(--bg-surface)"
              stroke="var(--border-paper)"
              strokeWidth="1.8"
            />
            <polygon
              points="20,31 28,31 22,40"
              fill="var(--bg-surface)"
              stroke="var(--border-paper)"
              strokeWidth="1.5"
            />
            <text
              x="38"
              y="22"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontFamily="var(--font-accent)"
              fontSize="21"
              fontWeight="700"
            >
              purr~
            </text>
          </g>
        ) : null}
      </g>
    </g>
  );
}
