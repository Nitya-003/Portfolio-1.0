/** Custom botanical & craft SVG illustration for each of the 6 skill books. */
export function SkillCategoryIllustration({ shelfId }: { shelfId: string }) {
  switch (shelfId) {
    case 'programming':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <rect
            x="18"
            y="14"
            width="144"
            height="92"
            rx="12"
            fill="var(--bg-chip-blush)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <path
            d="M64 44 L44 60 L64 76 M116 44 L136 60 L116 76 M96 38 L84 82"
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'web-development':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <rect
            x="16"
            y="16"
            width="148"
            height="88"
            rx="10"
            fill="var(--bg-elevated)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <rect x="16" y="16" width="148" height="20" rx="10" fill="var(--bg-chip-sage)" />
          <circle cx="30" cy="26" r="3.2" fill="var(--color-rose)" />
          <circle cx="42" cy="26" r="3.2" fill="var(--color-sun)" />
          <circle cx="54" cy="26" r="3.2" fill="var(--color-deep-sage)" />
          <rect x="30" y="48" width="56" height="42" rx="6" fill="var(--bg-chip-sage)" />
          <rect x="96" y="48" width="54" height="16" rx="5" fill="var(--color-sky)" />
          <rect x="96" y="72" width="44" height="14" rx="5" fill="var(--bg-chip-blush)" />
        </svg>
      );
    case 'ai-ml':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <g stroke="var(--color-deep-sage)" strokeWidth="2.4" opacity="0.75">
            <line x1="42" y1="34" x2="90" y2="28" />
            <line x1="42" y1="34" x2="90" y2="62" />
            <line x1="42" y1="84" x2="90" y2="62" />
            <line x1="42" y1="84" x2="90" y2="92" />
            <line x1="90" y1="28" x2="138" y2="58" />
            <line x1="90" y1="62" x2="138" y2="58" />
            <line x1="90" y1="92" x2="138" y2="58" />
          </g>
          <circle cx="42" cy="34" r="9" fill="var(--color-sky)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="42" cy="84" r="9" fill="var(--color-sky)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="90" cy="28" r="9" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="90" cy="62" r="9" fill="var(--color-sun)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="90" cy="92" r="9" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="138" cy="58" r="11" fill="var(--color-rose)" stroke="var(--text-primary)" strokeWidth="1.8" />
        </svg>
      );
    case 'databases':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <path
            d="M46 34 V88 C46 98 134 98 134 88 V34"
            fill="var(--color-sun)"
            opacity="0.78"
            stroke="var(--text-primary)"
            strokeWidth="2"
          />
          <ellipse
            cx="90"
            cy="34"
            rx="44"
            ry="13"
            fill="var(--color-cream)"
            stroke="var(--text-primary)"
            strokeWidth="2"
          />
          <path
            d="M46 54 C46 64 134 64 134 54 M46 72 C46 82 134 82 134 72"
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="2"
          />
        </svg>
      );
    case 'tools':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <rect
            x="24"
            y="22"
            width="132"
            height="76"
            rx="12"
            fill="var(--bg-chip)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <circle cx="66" cy="46" r="10" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="2" />
          <circle cx="66" cy="80" r="10" fill="var(--color-rose)" stroke="var(--text-primary)" strokeWidth="2" />
          <circle cx="114" cy="62" r="10" fill="var(--color-sky)" stroke="var(--text-primary)" strokeWidth="2" />
          <path
            d="M66 56 V70 M66 60 C66 60 114 58 114 72"
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="h-28 w-full max-w-[180px]"
        >
          <rect
            x="32"
            y="20"
            width="116"
            height="80"
            rx="10"
            fill="var(--bg-elevated)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <path
            d="M90 36 V60 M90 60 L62 80 M90 60 L118 80"
            stroke="var(--color-deep-sage)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="90" cy="36" r="9" fill="var(--color-sun)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="62" cy="80" r="9" fill="var(--color-blush)" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="118" cy="80" r="9" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.8" />
        </svg>
      );
  }
}
