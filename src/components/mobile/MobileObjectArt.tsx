import type { SectionId } from '../../data/types';

/** Compact lightweight SVG object illustration for MobileHome cards. */
export function MobileObjectIllustration({
  sectionId,
}: {
  sectionId: SectionId;
}) {
  switch (sectionId) {
    case 'projects':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <rect
            x="16"
            y="10"
            width="56"
            height="36"
            rx="5"
            fill="var(--color-paper)"
            stroke="var(--color-dark-wood)"
            strokeWidth="2"
          />
          <rect x="20" y="14" width="48" height="28" rx="3" fill="var(--color-dusk)" />
          <rect x="25" y="19" width="22" height="4" rx="2" fill="var(--color-sun)" />
          <rect x="25" y="26" width="34" height="3.5" rx="1.5" fill="var(--color-sky)" />
          <rect x="25" y="33" width="26" height="3.5" rx="1.5" fill="var(--color-sage)" />
          <path
            d="M10 46 H78 L82 54 H6 Z"
            fill="var(--color-cream)"
            stroke="var(--color-dark-wood)"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'skills':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <rect
            x="12"
            y="8"
            width="64"
            height="48"
            rx="6"
            fill="var(--wood-base)"
            stroke="var(--wood-grain)"
            strokeWidth="2"
          />
          <rect x="17" y="14" width="54" height="34" rx="3" fill="var(--color-dark-wood)" opacity="0.6" />
          <rect x="21" y="20" width="9" height="28" rx="2" fill="var(--color-rose)" />
          <rect x="31" y="23" width="9" height="25" rx="2" fill="var(--color-sage)" />
          <rect x="41" y="18" width="10" height="30" rx="2" fill="var(--color-sky)" />
          <rect x="52" y="22" width="9" height="26" rx="2" fill="var(--color-sun)" />
        </svg>
      );

    case 'about':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <rect x="14" y="14" width="60" height="38" rx="5" fill="var(--color-dark-wood)" />
          <path
            d="M18 16 Q31 13 43 17 V48 Q31 44 18 47 Z"
            fill="var(--color-cream)"
          />
          <path
            d="M45 17 Q57 13 70 16 V47 Q57 44 45 48 Z"
            fill="var(--color-paper)"
          />
          <line x1="23" y1="24" x2="38" y2="24" stroke="var(--color-ink)" strokeWidth="1.5" opacity="0.35" />
          <line x1="23" y1="31" x2="37" y2="31" stroke="var(--color-ink)" strokeWidth="1.5" opacity="0.35" />
          <path d="M40 47 L38 57 L42 54 L46 57 L46 47 Z" fill="var(--color-rose)" />
          <g transform="translate(59 14) rotate(22)">
            <rect width="5" height="26" rx="2" fill="var(--color-deep-sage)" />
            <polygon points="0,26 5,26 2.5,31" fill="var(--color-sun)" />
          </g>
        </svg>
      );

    case 'achievements':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <g transform="translate(14 10) rotate(-6)">
            <rect width="30" height="36" rx="3" fill="var(--color-cream)" stroke="var(--border-paper)" strokeWidth="1.5" />
            <rect x="4" y="4" width="22" height="20" rx="2" fill="var(--color-sky)" />
            <circle cx="19" cy="11" r="4" fill="var(--color-sun)" />
            <rect x="9" y="-4" width="12" height="6" rx="1" fill="var(--color-sage)" />
          </g>
          <g transform="translate(44 12) rotate(6)">
            <rect width="30" height="36" rx="3" fill="var(--color-paper)" stroke="var(--border-paper)" strokeWidth="1.5" />
            <rect x="4" y="4" width="22" height="20" rx="2" fill="var(--color-blush)" />
            <circle cx="15" cy="14" r="5" fill="var(--color-rose)" />
            <circle cx="15" cy="0" r="3.5" fill="var(--color-rose)" />
          </g>
        </svg>
      );

    case 'journey':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <rect
            x="16"
            y="8"
            width="56"
            height="46"
            rx="6"
            fill="var(--color-sky)"
            stroke="var(--wood-base)"
            strokeWidth="5"
          />
          <circle cx="56" cy="19" r="5" fill="var(--color-sun)" />
          <path d="M18 40 Q36 30 52 38 T70 36 V52 H18 Z" fill="var(--color-sage)" />
          <path d="M18 45 Q42 38 70 46 V52 H18 Z" fill="var(--color-deep-sage)" />
          <line x1="44" y1="10" x2="44" y2="52" stroke="var(--wood-base)" strokeWidth="3" />
          <line x1="18" y1="30" x2="70" y2="30" stroke="var(--wood-base)" strokeWidth="3" />
        </svg>
      );

    case 'contact':
      return (
        <svg aria-hidden="true" viewBox="0 0 88 64" className="h-14 w-20">
          <rect
            x="16"
            y="14"
            width="56"
            height="36"
            rx="5"
            fill="var(--color-cream)"
            stroke="var(--border-paper)"
            strokeWidth="1.8"
          />
          <path
            d="M17 16 L44 34 L71 16"
            fill="none"
            stroke="var(--color-wood)"
            strokeWidth="1.8"
          />
          <circle cx="44" cy="33" r="7" fill="var(--color-rose)" />
          <circle
            cx="44"
            cy="33"
            r="4"
            fill="none"
            stroke="var(--color-cream)"
            strokeWidth="1"
          />
        </svg>
      );
  }
}

/** Compact icon for the sticky BottomNav tabs. */
export function MobileTabIcon({ sectionId }: { sectionId: SectionId }) {
  switch (sectionId) {
    case 'projects':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M2 19h20" />
        </svg>
      );
    case 'skills':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case 'about':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'achievements':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      );
    case 'journey':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 20h18" />
          <path d="m4 17 5-7 4 5 3-4 4 6" />
        </svg>
      );
    case 'contact':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}
