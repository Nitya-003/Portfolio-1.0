import { Hotspot } from './Hotspot';

interface PolaroidSpec {
  id: string;
  x: number;
  y: number;
  rotate: number;
  accent: 'tape' | 'pin';
  tapeColor: string;
  art: 'hills' | 'moon' | 'flowers' | 'tea' | 'camera' | 'leaf' | 'plane';
}

const POLAROIDS: PolaroidSpec[] = [
  {
    id: 'polaroid-hills',
    x: 540,
    y: 122,
    rotate: -5,
    accent: 'tape',
    tapeColor: 'var(--color-sage)',
    art: 'hills',
  },
  {
    id: 'polaroid-moon',
    x: 668,
    y: 112,
    rotate: 3,
    accent: 'pin',
    tapeColor: 'var(--color-rose)',
    art: 'moon',
  },
  {
    id: 'polaroid-flowers',
    x: 800,
    y: 120,
    rotate: 4,
    accent: 'tape',
    tapeColor: 'var(--color-blush)',
    art: 'flowers',
  },
  {
    id: 'polaroid-tea',
    x: 534,
    y: 256,
    rotate: 4,
    accent: 'pin',
    tapeColor: 'var(--color-sun)',
    art: 'tea',
  },
  {
    id: 'polaroid-camera',
    x: 654,
    y: 244,
    rotate: -3,
    accent: 'tape',
    tapeColor: 'var(--color-sky)',
    art: 'camera',
  },
  {
    id: 'polaroid-leaf',
    x: 774,
    y: 258,
    rotate: -5,
    accent: 'pin',
    tapeColor: 'var(--color-sage)',
    art: 'leaf',
  },
  {
    id: 'polaroid-plane',
    x: 866,
    y: 234,
    rotate: 6,
    accent: 'tape',
    tapeColor: 'var(--color-sun)',
    art: 'plane',
  },
];

function PolaroidArt({ kind }: { kind: PolaroidSpec['art'] }) {
  switch (kind) {
    case 'hills':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-sky)" />
          <circle cx="56" cy="18" r="9" fill="var(--color-sun)" />
          <path d="M0 46 Q24 28 46 44 T74 40 V66 H0 Z" fill="var(--color-sage)" />
          <path d="M0 54 Q34 40 74 52 V66 H0 Z" fill="var(--color-deep-sage)" />
        </g>
      );
    case 'moon':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-deep-navy)" />
          <circle cx="24" cy="20" r="9" fill="var(--color-moon)" />
          <circle cx="28" cy="18" r="7" fill="var(--color-deep-navy)" />
          <circle cx="52" cy="16" r="1.6" fill="var(--color-lamp)" />
          <circle cx="60" cy="28" r="1.4" fill="var(--color-moon)" />
          <path d="M0 46 Q37 38 74 48 V66 H0 Z" fill="var(--color-dusk)" />
        </g>
      );
    case 'flowers':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-cream)" />
          <path d="M29 44 H45 L42 62 H32 Z" fill="var(--color-wood)" />
          <path d="M37 44 V22 M37 44 L26 26 M37 44 L48 27" stroke="var(--color-deep-sage)" strokeWidth="2.2" />
          <circle cx="37" cy="20" r="6" fill="var(--color-rose)" />
          <circle cx="25" cy="26" r="5" fill="var(--color-blush)" />
          <circle cx="49" cy="27" r="5" fill="var(--color-sun)" />
        </g>
      );
    case 'tea':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-blush)" opacity="0.85" />
          <ellipse cx="37" cy="52" rx="20" ry="4.5" fill="var(--color-paper)" />
          <rect x="24" y="34" width="24" height="17" rx="5" fill="var(--color-cream)" />
          <path d="M48 38 C55 38 55 47 48 47" fill="none" stroke="var(--color-cream)" strokeWidth="2.5" />
          <path d="M32 28 Q30 22 34 18 M40 27 Q38 21 42 17" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" opacity="0.45" />
        </g>
      );
    case 'camera':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-paper)" />
          <rect x="15" y="24" width="44" height="28" rx="6" fill="var(--color-dark-wood)" />
          <rect x="26" y="18" width="16" height="7" rx="2.5" fill="var(--color-wood)" />
          <circle cx="37" cy="38" r="10" fill="var(--color-cream)" />
          <circle cx="37" cy="38" r="6" fill="var(--color-dusk)" />
          <circle cx="51" cy="30" r="2.2" fill="var(--color-lamp)" />
        </g>
      );
    case 'leaf':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-cream)" />
          <path d="M18 54 C24 32 42 16 58 14 C56 36 40 50 18 54 Z" fill="var(--color-sage)" />
          <path d="M18 54 Q38 35 56 16" fill="none" stroke="var(--color-deep-sage)" strokeWidth="2" />
        </g>
      );
    case 'plane':
      return (
        <g>
          <rect width="74" height="66" rx="3" fill="var(--color-sky)" />
          <path d="M14 48 Q26 42 36 44" fill="none" stroke="var(--color-cream)" strokeWidth="2" strokeDasharray="3 3" />
          <polygon points="24,34 58,20 40,46 34,36" fill="var(--color-cream)" />
          <polygon points="34,36 58,20 40,46" fill="var(--color-paper)" />
        </g>
      );
  }
}

/** Layer 3: Wall of pinned polaroid-style photographs with washi tape and simple painted art. */
export function PhotoWall() {
  return (
    <g id="layer-photo-wall">
      <Hotspot sectionId="achievements">
        {/* Subtle twine string behind upper row */}
        <path
          d="M528 118 Q720 144 926 116"
          fill="none"
          stroke="var(--color-wood)"
          strokeWidth="2"
          opacity="0.55"
        />

        {POLAROIDS.map((item) => (
          <g
            key={item.id}
            transform={`translate(${item.x} ${item.y}) rotate(${item.rotate})`}
            filter="url(#soft-shadow)"
          >
            {/* Polaroid paper card */}
            <rect
              x="0"
              y="0"
              width="90"
              height="108"
              rx="4"
              fill="url(#paper-gradient)"
              stroke="var(--border-paper)"
              strokeWidth="1.5"
            />
            {/* Inner painted artwork */}
            <g transform="translate(8 9)">
              <PolaroidArt kind={item.art} />
            </g>
            {/* Tiny handwritten squiggle caption */}
            <path
              d="M16 91 Q32 88 46 92 T68 90"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.32"
            />
            {/* Washi tape or pushpin */}
            {item.accent === 'tape' ? (
              <rect
                x="24"
                y="-8"
                width="42"
                height="13"
                rx="2"
                fill={item.tapeColor}
                opacity="0.82"
                transform="rotate(-4 45 -1)"
              />
            ) : (
              <g transform="translate(45 2)">
                <circle cx="0" cy="0" r="6" fill={item.tapeColor} />
                <circle cx="-1.8" cy="-1.8" r="2" fill="var(--color-cream)" opacity="0.7" />
              </g>
            )}
          </g>
        ))}
      </Hotspot>
    </g>
  );
}
