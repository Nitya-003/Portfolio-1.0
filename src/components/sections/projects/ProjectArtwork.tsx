import type { Project } from '../../../data/types';
import type { PlaceholderSlideMeta } from './projectHelpers';

/** Small pressed-flower ribbon for featured projects. */
export function PressedFlowerRibbon() {
  return (
    <span
      title="Featured project"
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-paper)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)] shadow-sm"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0"
        fill="none"
      >
        <path
          d="M12 20V11"
          stroke="var(--color-deep-sage)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 16C9.5 15.5 8 13.5 8.5 11.5C10.5 12 11.5 13.5 12 16Z"
          fill="var(--color-sage)"
        />
        <circle cx="12" cy="7.5" r="2.2" fill="var(--color-sun)" />
        <circle cx="9.2" cy="8.5" r="2.1" fill="var(--color-rose)" opacity="0.9" />
        <circle cx="14.8" cy="8.5" r="2.1" fill="var(--color-rose)" opacity="0.9" />
        <circle cx="10.4" cy="5.5" r="2" fill="var(--color-blush)" />
        <circle cx="13.6" cy="5.5" r="2" fill="var(--color-blush)" />
      </svg>
      <span className="font-accent text-sm leading-none">Featured</span>
    </span>
  );
}

/** Tiny hand-drawn style SVG doodle icon tailored to each project. */
export function ProjectDoodle({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'task-pilot':
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <circle cx="10" cy="10" r="4" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <circle cx="26" cy="10" r="4" fill="var(--color-sun)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <circle cx="18" cy="26" r="4.5" fill="var(--color-blush)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <path d="M13 13L16 22M23 13L20 22" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'crude-flow':
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <path d="M6 21H30L26 27H10L6 21Z" fill="var(--color-wood)" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M14 21V11H22V21" fill="var(--color-sky)" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M5 30Q11 27 18 30T31 30" fill="none" stroke="var(--color-deep-sage)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'legal-ease':
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <rect x="8" y="6" width="20" height="24" rx="3" fill="var(--color-cream)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <path d="M13 13H23M13 18H23M13 23H19" stroke="var(--text-primary)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="25" cy="25" r="5" fill="var(--color-rose)" stroke="var(--text-primary)" strokeWidth="1.4" />
        </svg>
      );
    case 'careerz':
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <circle cx="18" cy="18" r="11" fill="var(--color-sun)" opacity="0.55" stroke="var(--text-primary)" strokeWidth="1.6" />
          <polygon points="18,10 22,18 18,26 14,18" fill="var(--color-deep-sage)" stroke="var(--text-primary)" strokeWidth="1.4" />
        </svg>
      );
    case 'cropchain':
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <path d="M18 28V14" stroke="var(--color-deep-sage)" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 18C12 18 9 13 11 9C15 9 18 13 18 18Z" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.4" />
          <path d="M18 16C24 16 27 11 25 7C21 7 18 11 18 16Z" fill="var(--color-sage)" stroke="var(--text-primary)" strokeWidth="1.4" />
          <rect x="11" y="27" width="14" height="4" rx="2" fill="var(--color-wood)" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 36 36" className="h-8 w-8">
          <rect x="9" y="16" width="18" height="13" rx="3" fill="var(--color-blush)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <path d="M13 16V12A5 5 0 0 1 23 12V16" fill="none" stroke="var(--text-primary)" strokeWidth="1.8" />
          <circle cx="18" cy="22.5" r="2" fill="var(--text-primary)" />
        </svg>
      );
  }
}

/** Tasteful illustrated placeholder slide for projects without screenshots in /public/projects/<id>/. */
export function ProjectPlaceholderSlide({
  project,
  slide,
}: {
  project: Project;
  slide: PlaceholderSlideMeta;
}) {
  if (slide.variant === 'overview') {
    return (
      <svg
        role="img"
        aria-label={slide.alt}
        viewBox="0 0 480 300"
        className="h-full w-full"
      >
        <rect width="480" height="300" rx="14" fill="var(--bg-surface)" />
        <rect
          x="24"
          y="24"
          width="432"
          height="252"
          rx="10"
          fill="var(--bg-elevated)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <rect x="24" y="24" width="432" height="34" rx="10" fill="var(--bg-chip)" />
        <circle cx="44" cy="41" r="5" fill="var(--color-rose)" />
        <circle cx="62" cy="41" r="5" fill="var(--color-sun)" />
        <circle cx="80" cy="41" r="5" fill="var(--color-sage)" />
        <rect x="112" y="34" width="160" height="14" rx="7" fill="var(--bg-surface)" />
        <rect x="46" y="78" width="190" height="18" rx="6" fill="var(--color-sage)" opacity="0.55" />
        <rect x="46" y="108" width="250" height="10" rx="5" fill="var(--border-paper)" />
        <rect x="46" y="126" width="215" height="10" rx="5" fill="var(--border-paper)" />
        <rect x="46" y="158" width="120" height="90" rx="8" fill="var(--bg-chip-sage)" />
        <rect x="180" y="158" width="120" height="90" rx="8" fill="var(--bg-chip-blush)" opacity="0.7" />
        <rect x="314" y="158" width="118" height="90" rx="8" fill="var(--bg-chip)" />
        <g transform="translate(344 82) scale(1.6)">
          <ProjectDoodle projectId={project.id} />
        </g>
      </svg>
    );
  }

  if (slide.variant === 'architecture') {
    return (
      <svg
        role="img"
        aria-label={slide.alt}
        viewBox="0 0 480 300"
        className="h-full w-full"
      >
        <rect width="480" height="300" rx="14" fill="var(--bg-surface)" />
        <path
          d="M110 150 H370"
          stroke="var(--color-sage)"
          strokeWidth="4"
          strokeDasharray="8 6"
        />
        <rect
          x="44"
          y="102"
          width="112"
          height="96"
          rx="14"
          fill="var(--bg-elevated)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <rect
          x="184"
          y="88"
          width="112"
          height="124"
          rx="14"
          fill="var(--bg-chip-sage)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <rect
          x="324"
          y="102"
          width="112"
          height="96"
          rx="14"
          fill="var(--bg-chip-blush)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <circle cx="100" cy="136" r="14" fill="var(--color-sky)" />
        <circle cx="240" cy="136" r="16" fill="var(--color-sun)" />
        <circle cx="380" cy="136" r="14" fill="var(--color-rose)" />
        <rect x="64" y="164" width="72" height="10" rx="5" fill="var(--border-paper)" />
        <rect x="200" y="168" width="80" height="10" rx="5" fill="var(--border-paper)" />
        <rect x="344" y="164" width="72" height="10" rx="5" fill="var(--border-paper)" />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-label={slide.alt}
      viewBox="0 0 480 300"
      className="h-full w-full"
    >
      <rect width="480" height="300" rx="14" fill="var(--bg-surface)" />
      <rect
        x="56"
        y="36"
        width="368"
        height="228"
        rx="14"
        fill="var(--bg-elevated)"
        stroke="var(--border-paper)"
        strokeWidth="2"
      />
      {[0, 1, 2, 3].map((row) => {
        const y = 70 + row * 44;
        return (
          <g key={row}>
            <circle
              cx="96"
              cy={y + 8}
              r="10"
              fill={row % 2 === 0 ? 'var(--color-sage)' : 'var(--color-blush)'}
            />
            <path
              d={`M92 ${y + 8} L95 ${y + 11} L101 ${y + 5}`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="122"
              y={y}
              width={240 - row * 24}
              height="14"
              rx="7"
              fill="var(--bg-chip)"
            />
          </g>
        );
      })}
    </svg>
  );
}
