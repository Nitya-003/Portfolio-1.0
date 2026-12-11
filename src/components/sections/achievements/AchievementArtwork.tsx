import type { AchievementMotif } from '../../../data/types';

/** Hand-painted style SVG illustration inside each achievement polaroid. */
export function AchievementIllustration({
  motif,
}: {
  motif: AchievementMotif;
}) {
  switch (motif) {
    case 'trophy':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 135"
          className="h-full w-full"
        >
          <rect width="180" height="135" rx="6" fill="var(--color-sky)" opacity="0.65" />
          <circle cx="90" cy="64" r="46" fill="var(--color-cream)" opacity="0.55" />
          {/* Trophy cup */}
          <path
            d="M64 36 H116 L110 70 C106 86 74 86 70 70 Z"
            fill="var(--color-sun)"
            stroke="var(--color-dark-wood)"
            strokeWidth="2.2"
          />
          <path
            d="M65 42 C50 42 50 64 68 64 M115 42 C130 42 130 64 112 64"
            fill="none"
            stroke="var(--color-dark-wood)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="85" y="82" width="10" height="16" fill="var(--color-wood)" />
          <rect
            x="68"
            y="98"
            width="44"
            height="12"
            rx="4"
            fill="var(--color-dark-wood)"
          />
          {/* Tiny star & sparkles */}
          <polygon
            points="90,46 93,54 101,54 95,59 97,67 90,62 83,67 85,59 79,54 87,54"
            fill="var(--color-cream)"
          />
          <circle cx="42" cy="34" r="3" fill="var(--color-rose)" />
          <circle cx="138" cy="32" r="3.5" fill="var(--color-sun)" />
        </svg>
      );

    case 'medal':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 135"
          className="h-full w-full"
        >
          <rect width="180" height="135" rx="6" fill="var(--color-sage)" opacity="0.45" />
          <circle cx="90" cy="70" r="44" fill="var(--color-cream)" opacity="0.48" />
          {/* Ribbon */}
          <polygon points="68,20 84,20 92,62 78,62" fill="var(--color-rose)" />
          <polygon points="112,20 96,20 88,62 102,62" fill="var(--color-deep-sage)" />
          {/* Medal */}
          <circle
            cx="90"
            cy="80"
            r="26"
            fill="var(--color-sun)"
            stroke="var(--color-dark-wood)"
            strokeWidth="2.4"
          />
          <circle
            cx="90"
            cy="80"
            r="19"
            fill="none"
            stroke="var(--color-cream)"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <polygon
            points="90,68 93.5,76 102,76 95,81 97.5,89 90,84 82.5,89 85,81 78,76 86.5,76"
            fill="var(--color-cream)"
          />
        </svg>
      );

    case 'star':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 135"
          className="h-full w-full"
        >
          <rect width="180" height="135" rx="6" fill="var(--color-dusk)" opacity="0.9" />
          <circle cx="90" cy="68" r="42" fill="var(--color-lamp)" opacity="0.22" />
          <polygon
            points="90,26 101,53 130,55 107,73 115,102 90,86 65,102 73,73 50,55 79,53"
            fill="var(--color-lamp)"
            stroke="var(--color-cream)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="34" r="2.5" fill="var(--color-moon)" />
          <circle cx="142" cy="36" r="2.2" fill="var(--color-moon)" />
          <circle cx="136" cy="96" r="2.8" fill="var(--color-sky)" />
          <circle cx="44" cy="94" r="2" fill="var(--color-blush)" />
        </svg>
      );

    case 'rocket':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 135"
          className="h-full w-full"
        >
          <rect width="180" height="135" rx="6" fill="var(--color-blush)" opacity="0.65" />
          <path
            d="M0 105 Q46 86 92 104 T180 96 V135 H0 Z"
            fill="var(--color-cream)"
            opacity="0.72"
          />
          {/* Rocket angled up-right */}
          <g transform="translate(90 66) rotate(28)">
            <path
              d="M0 -36 C16 -18 16 14 10 26 H-10 C-16 14 -16 -18 0 -36 Z"
              fill="var(--color-cream)"
              stroke="var(--color-dark-wood)"
              strokeWidth="2.2"
            />
            <path d="M-10 12 L-22 26 L-8 24 Z" fill="var(--color-rose)" />
            <path d="M10 12 L22 26 L8 24 Z" fill="var(--color-rose)" />
            <circle
              cx="0"
              cy="-6"
              r="7"
              fill="var(--color-sky)"
              stroke="var(--color-dark-wood)"
              strokeWidth="1.8"
            />
            <path d="M-6 26 Q0 42 6 26 Z" fill="var(--color-sun)" />
          </g>
        </svg>
      );

    case 'pen':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 135"
          className="h-full w-full"
        >
          <rect width="180" height="135" rx="6" fill="var(--color-paper)" />
          {/* Open notebook sheet */}
          <rect
            x="30"
            y="22"
            width="120"
            height="90"
            rx="8"
            fill="var(--color-cream)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <g stroke="var(--color-wood)" strokeWidth="1.8" strokeLinecap="round" opacity="0.45">
            <line x1="46" y1="46" x2="112" y2="46" />
            <line x1="46" y1="62" x2="128" y2="62" />
            <line x1="46" y1="78" x2="104" y2="78" />
          </g>
          {/* Fountain pen */}
          <g transform="translate(104 72) rotate(-35)">
            <rect
              x="-34"
              y="-6"
              width="62"
              height="12"
              rx="5"
              fill="var(--color-deep-sage)"
            />
            <polygon points="28,-6 28,6 44,0" fill="var(--color-sun)" />
            <circle cx="42" cy="0" r="1.4" fill="var(--color-ink)" />
          </g>
          <circle cx="52" cy="94" r="6" fill="var(--color-rose)" opacity="0.7" />
        </svg>
      );
  }
}
