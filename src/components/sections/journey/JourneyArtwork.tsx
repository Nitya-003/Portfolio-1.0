import type { JourneyCategory } from '../../../data/types';

/** Distinct flower/sign SVG icon for each Journey category. */
export function CategoryFlowerIcon({
  category,
  className = 'h-5 w-5',
}: {
  category: JourneyCategory;
  className?: string;
}) {
  switch (category) {
    case 'work':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="3" fill="var(--color-sun)" />
          <circle cx="12" cy="6" r="3" fill="var(--color-rose)" />
          <circle cx="17.5" cy="10" r="3" fill="var(--color-rose)" />
          <circle cx="15.5" cy="16.5" r="3" fill="var(--color-rose)" />
          <circle cx="8.5" cy="16.5" r="3" fill="var(--color-rose)" />
          <circle cx="6.5" cy="10" r="3" fill="var(--color-rose)" />
        </svg>
      );
    case 'opensource':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <path
            d="M12 20V8"
            stroke="var(--color-deep-sage)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 14C7 14 5 9 8 6C11 6 12 10 12 14Z"
            fill="var(--color-sage)"
          />
          <path
            d="M12 11C17 11 19 6 16 4C13 4 12 8 12 11Z"
            fill="var(--color-deep-sage)"
          />
        </svg>
      );
    case 'organising':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <polygon
            points="12,3 14.8,8.8 21,9.6 16.4,14 17.6,20.2 12,17.2 6.4,20.2 7.6,14 3,9.6 9.2,8.8"
            fill="var(--color-sun)"
            stroke="var(--color-dark-wood)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'programs':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="2.8" fill="var(--color-dark-wood)" />
          <ellipse cx="12" cy="6" rx="2.6" ry="3.8" fill="var(--color-blush)" />
          <ellipse cx="12" cy="18" rx="2.6" ry="3.8" fill="var(--color-blush)" />
          <ellipse cx="6" cy="12" rx="3.8" ry="2.6" fill="var(--color-blush)" />
          <ellipse cx="18" cy="12" rx="3.8" ry="2.6" fill="var(--color-blush)" />
        </svg>
      );
    case 'communities':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <circle cx="12" cy="12" r="2.6" fill="var(--color-sun)" />
          <circle cx="12" cy="6.5" r="3" fill="var(--color-sky)" />
          <circle cx="17" cy="11.5" r="3" fill="var(--color-sky)" />
          <circle cx="14.5" cy="17" r="3" fill="var(--color-sky)" />
          <circle cx="9.5" cy="17" r="3" fill="var(--color-sky)" />
          <circle cx="7" cy="11.5" r="3" fill="var(--color-sky)" />
        </svg>
      );
    case 'education':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
          <rect x="10.5" y="10" width="3" height="11" rx="1" fill="var(--color-dark-wood)" />
          <path
            d="M5 6 H17 L20 9 L17 12 H5 Z"
            fill="var(--color-wood)"
            stroke="var(--color-dark-wood)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/** Horizon wooden signpost placed at the top of the journey path. */
export function HorizonSignpost() {
  return (
    <div className="relative mx-auto flex w-fit flex-col items-center">
      <div className="wood relative flex items-center gap-3 rounded-[14px] px-5 py-3 shadow-[var(--shadow-wood)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          className="h-6 w-6 shrink-0"
          fill="none"
        >
          <path
            d="M14 24V12"
            stroke="var(--color-sage)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M14 16C9 16 7 11 10 8C13 8 14 12 14 16Z"
            fill="var(--color-sage)"
          />
          <path
            d="M14 13C19 13 21 8 18 5C15 5 14 9 14 13Z"
            fill="var(--color-sun)"
          />
        </svg>
        <p className="font-accent text-2xl leading-none font-bold text-[var(--text-on-wood)] sm:text-3xl">
          Next: more to learn...
        </p>
      </div>
      <div
        aria-hidden="true"
        className="h-6 w-2.5 rounded-b-sm bg-[var(--color-dark-wood)]"
      />
    </div>
  );
}

/** Rolling countryside hills and winding sand path backdrop (desktop/tablet). */
export function CountrysideBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 1200"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Sky wash at horizon */}
      <rect width="800" height="240" fill="var(--color-sky)" opacity="0.22" />
      <circle cx="670" cy="84" r="34" fill="var(--color-sun)" opacity="0.45" />

      {/* Layered rolling hills */}
      <path
        d="M0 170 Q210 110 420 158 T800 142 V1200 H0 Z"
        fill="var(--color-sage)"
        opacity="0.24"
      />
      <path
        d="M0 390 Q240 315 470 385 T800 355 V1200 H0 Z"
        fill="var(--color-deep-sage)"
        opacity="0.16"
      />
      <path
        d="M0 680 Q210 615 430 675 T800 640 V1200 H0 Z"
        fill="var(--color-sage)"
        opacity="0.22"
      />
      <path
        d="M0 950 Q260 890 500 948 T800 910 V1200 H0 Z"
        fill="var(--color-deep-sage)"
        opacity="0.18"
      />

      {/* Winding countryside path from bottom (2021) up to horizon (future) */}
      <path
        d="M400 72 C330 170, 470 265, 400 370 C320 480, 480 580, 400 695 C325 805, 475 910, 400 1020 C355 1095, 430 1150, 400 1192"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="26"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        d="M400 72 C330 170, 470 265, 400 370 C320 480, 480 580, 400 695 C325 805, 475 910, 400 1020 C355 1095, 430 1150, 400 1192"
        fill="none"
        stroke="var(--color-wood)"
        strokeWidth="3"
        strokeDasharray="10 10"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}
