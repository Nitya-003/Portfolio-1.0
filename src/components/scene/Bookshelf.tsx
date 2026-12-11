import { Hotspot } from './Hotspot';
import { useHotspotContext } from './hotspotContext';

interface BookSpine {
  x: number;
  width: number;
  height: number;
  color: string;
  bandColor: string;
  label: string;
  tilt?: number;
}

const SHELF_1_BOOKS: BookSpine[] = [
  {
    x: 1168,
    width: 30,
    height: 112,
    color: 'var(--color-rose)',
    bandColor: 'var(--color-cream)',
    label: 'CODE',
  },
  {
    x: 1202,
    width: 28,
    height: 106,
    color: 'var(--color-sage)',
    bandColor: 'var(--color-paper)',
    label: 'WEB',
  },
  {
    x: 1234,
    width: 32,
    height: 116,
    color: 'var(--color-sky)',
    bandColor: 'var(--color-deep-sage)',
    label: 'AI/ML',
  },
  {
    x: 1272,
    width: 26,
    height: 102,
    color: 'var(--color-sun)',
    bandColor: 'var(--color-dark-wood)',
    label: 'DATA',
    tilt: -5,
  },
];

const SHELF_2_BOOKS: BookSpine[] = [
  {
    x: 1316,
    width: 30,
    height: 108,
    color: 'var(--color-wood)',
    bandColor: 'var(--color-cream)',
    label: 'TOOLS',
  },
  {
    x: 1350,
    width: 34,
    height: 114,
    color: 'var(--color-deep-sage)',
    bandColor: 'var(--color-paper)',
    label: 'CS',
  },
  {
    x: 1390,
    width: 24,
    height: 98,
    color: 'var(--color-blush)',
    bandColor: 'var(--color-dark-wood)',
    label: 'NOTES',
    tilt: 4,
  },
];

function Book({
  book,
  shelfY,
  isHovered,
}: {
  book: BookSpine;
  shelfY: number;
  isHovered: boolean;
}) {
  const y = shelfY - book.height;
  const cx = book.x + book.width / 2;
  const cy = shelfY;

  return (
    <g
      transform={book.tilt ? `rotate(${book.tilt} ${cx} ${cy})` : undefined}
    >
      <g className="shelf-book" data-hovered={isHovered ? 'true' : 'false'}>
        <rect
          x={book.x}
          y={y}
          width={book.width}
          height={book.height}
          rx="4"
          fill={book.color}
          stroke="var(--color-ink)"
          strokeWidth="1.2"
          strokeOpacity="0.22"
        />
        <rect
          x={book.x + 2}
          y={y + 12}
          width={book.width - 4}
          height="7"
          rx="2"
          fill={book.bandColor}
          opacity="0.72"
        />
        <rect
          x={book.x + 2}
          y={shelfY - 18}
          width={book.width - 4}
          height="6"
          rx="2"
          fill={book.bandColor}
          opacity="0.72"
        />
        <text
          x={cx}
          y={y + book.height / 2 + 4}
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="8.5"
          fontWeight="700"
          opacity="0.75"
          transform={`rotate(-90 ${cx} ${y + book.height / 2})`}
        >
          {book.label}
        </text>
      </g>
    </g>
  );
}

/** Layer 4: Wooden bookshelf with 6 distinct skill book spines that slide out on hover/focus. */
export function Bookshelf() {
  const { activeHotspot, hoveredBook } = useHotspotContext();
  const isShelfFocused = activeHotspot === 'skills' && hoveredBook === null;

  return (
    <g id="layer-bookshelf">
      <Hotspot sectionId="skills">
        <g filter="url(#soft-shadow)">
          <rect
            x="1142"
            y="124"
            width="362"
            height="562"
            rx="10"
            fill="url(#wood-grain-pattern)"
            stroke="var(--wood-grain)"
            strokeWidth="2.5"
          />
          <rect
            x="1132"
            y="116"
            width="382"
            height="18"
            rx="6"
            fill="url(#wood-grain-pattern)"
            stroke="var(--wood-grain)"
            strokeWidth="2"
          />
        </g>

        {[150, 294, 434, 574].map((shelfTop) => (
          <rect
            key={shelfTop}
            x="1160"
            y={shelfTop}
            width="326"
            height="122"
            rx="4"
            fill="var(--color-dark-wood)"
            opacity="0.58"
          />
        ))}

        {/* Shelf 1: 4 core skill books + small globe */}
        {SHELF_1_BOOKS.map((book) => (
          <Book
            key={book.label}
            book={book}
            shelfY={272}
            isHovered={
              hoveredBook === book.label ||
              (isShelfFocused && book.label === 'AI/ML')
            }
          />
        ))}
        <g transform="translate(1396 206)">
          <path d="M18 52 H42 L34 66 H26 Z" fill="var(--color-sun)" />
          <path
            d="M30 12 A20 20 0 1 1 30 52"
            fill="none"
            stroke="var(--color-dark-wood)"
            strokeWidth="3"
          />
          <circle cx="30" cy="32" r="16" fill="var(--color-sky)" />
          <path
            d="M20 28 Q28 22 36 30 T40 40 Q28 42 22 36 Z"
            fill="var(--color-sage)"
          />
        </g>

        {/* Shelf 2: swaying potted plant + remaining skill books */}
        <g transform="translate(1180 344)">
          <g className="anim-sway-bottom anim-sway-phase-4">
            <path
              d="M30 38 C20 24 8 28 10 18 C22 18 28 28 30 38 Z"
              fill="var(--color-sage)"
            />
            <path
              d="M30 38 C42 22 54 26 50 14 C38 14 34 26 30 38 Z"
              fill="var(--color-deep-sage)"
            />
            <path
              d="M30 38 C28 18 32 8 36 16 C38 24 34 32 30 38 Z"
              fill="var(--color-sage)"
            />
          </g>
          <path d="M12 44 H48 L43 72 H17 Z" fill="var(--color-rose)" />
          <rect x="9" y="38" width="42" height="8" rx="3" fill="var(--color-blush)" />
        </g>
        {SHELF_2_BOOKS.map((book) => (
          <Book
            key={book.label}
            book={book}
            shelfY={416}
            isHovered={
              hoveredBook === book.label ||
              (isShelfFocused && book.label === 'CS')
            }
          />
        ))}

        {/* Shelf 3: stacked books + vintage camera & succulent */}
        <g transform="translate(1174 514)">
          <rect x="0" y="24" width="96" height="18" rx="4" fill="var(--color-paper)" />
          <rect x="8" y="8" width="84" height="16" rx="4" fill="var(--color-sage)" />
          <rect x="18" y="-6" width="66" height="14" rx="4" fill="var(--color-blush)" />
        </g>
        <g transform="translate(1312 512)">
          <rect
            x="0"
            y="10"
            width="52"
            height="34"
            rx="6"
            fill="var(--color-ink)"
            opacity="0.82"
          />
          <rect x="12" y="2" width="18" height="8" rx="2" fill="var(--color-wood)" />
          <circle cx="26" cy="27" r="11" fill="var(--color-cream)" />
          <circle cx="26" cy="27" r="7" fill="var(--color-dusk)" />
        </g>
        <g transform="translate(1408 504)">
          <path d="M12 26 H42 L38 52 H16 Z" fill="var(--color-wood)" />
          <ellipse cx="27" cy="18" rx="11" ry="14" fill="var(--color-deep-sage)" />
          <ellipse cx="18" cy="22" rx="6" ry="8" fill="var(--color-sage)" />
          <ellipse cx="36" cy="20" rx="6" ry="9" fill="var(--color-sage)" />
        </g>

        {/* Bottom shelf */}
        <g transform="translate(1176 616)">
          <rect
            x="0"
            y="8"
            width="136"
            height="62"
            rx="10"
            fill="var(--color-paper)"
            stroke="var(--color-wood)"
            strokeWidth="2.5"
          />
          <line
            x1="12"
            y1="28"
            x2="124"
            y2="28"
            stroke="var(--color-wood)"
            strokeWidth="2"
            opacity="0.5"
          />
          <line
            x1="12"
            y1="46"
            x2="124"
            y2="46"
            stroke="var(--color-wood)"
            strokeWidth="2"
            opacity="0.5"
          />
          <rect x="52" y="16" width="32" height="8" rx="4" fill="var(--color-dark-wood)" />
        </g>
        <g transform="translate(1344 624)">
          <rect x="0" y="38" width="112" height="20" rx="4" fill="var(--color-sky)" />
          <rect x="10" y="18" width="96" height="20" rx="4" fill="var(--color-rose)" />
          <rect x="24" y="2" width="70" height="16" rx="4" fill="var(--color-sun)" />
        </g>
      </Hotspot>
    </g>
  );
}
