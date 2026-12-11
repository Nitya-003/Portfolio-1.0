/** Small illustrated circular portrait of Nitya for the diary left page. */
export function DiaryPortrait() {
  return (
    <svg
      role="img"
      aria-label="Illustrated portrait of Nitya"
      viewBox="0 0 96 96"
      className="h-20 w-20 shrink-0 rounded-full border-2 border-[var(--border-paper)] bg-[var(--color-sky)]/35 shadow-sm"
    >
      {/* Back dark dreamy open wavy hair */}
      <path
        d="M23 45 C21 12, 75 12, 73 45 C77 62, 74 78, 66 88 C58 84, 54 74, 52 64 L44 64 C42 74, 38 84, 30 88 C22 78, 19 62, 23 45 Z"
        fill="#352B2B"
      />
      <path
        d="M24 52 Q20 68 29 80 M72 52 Q76 68 67 80"
        fill="none"
        stroke="#574747"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Cream cardigan & blush collar */}
      <path
        d="M22 96 C24 72 72 72 74 96 Z"
        fill="var(--color-cream)"
        stroke="var(--border-paper)"
        strokeWidth="1.6"
      />
      <polygon points="41,74 55,74 48,88" fill="var(--color-blush)" />

      {/* Neck & face */}
      <rect x="43" y="61" width="10" height="14" rx="4" fill="#F0C6AE" />
      <ellipse cx="48" cy="45" rx="18" ry="18" fill="#F3CBB4" />

      {/* Cheek blush & gentle smile */}
      <ellipse cx="38" cy="49" rx="3.8" ry="2.2" fill="var(--color-rose)" opacity="0.5" />
      <ellipse cx="58" cy="49" rx="3.8" ry="2.2" fill="var(--color-rose)" opacity="0.5" />
      <path
        d="M43 54 Q48 58 53 54"
        fill="none"
        stroke="#8D5B4C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <circle cx="41" cy="43" r="2.3" fill="#2D2424" />
      <circle cx="55" cy="43" r="2.3" fill="#2D2424" />
      <circle cx="41.8" cy="42.2" r="0.8" fill="var(--color-cream)" />
      <circle cx="55.8" cy="42.2" r="0.8" fill="var(--color-cream)" />

      {/* Full crown & dreamy curtain bangs */}
      <path
        d="M28 45 C26 16, 70 16, 68 45 C63 34, 56 30, 48 32 C40 30, 33 34, 28 45 Z"
        fill="#352B2B"
      />
      <path
        d="M28 41 C25 54, 27 66, 32 75 C34 65, 33 54, 32 43 Z"
        fill="#352B2B"
      />
      <path
        d="M68 41 C71 54, 69 66, 64 75 C62 65, 63 54, 64 43 Z"
        fill="#352B2B"
      />
      <path
        d="M30 33 Q48 22 66 33"
        fill="none"
        stroke="var(--color-sage)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <g transform="translate(63 32)">
        <circle cx="-2" cy="0" r="2" fill="var(--color-blush)" />
        <circle cx="2" cy="0" r="2" fill="var(--color-blush)" />
        <circle cx="0" cy="-2" r="2" fill="var(--color-rose)" />
        <circle cx="0" cy="2" r="2" fill="var(--color-rose)" />
        <circle cx="0" cy="0" r="1.4" fill="var(--color-sun)" />
      </g>
    </svg>
  );
}

/** Pressed flower botanical corner accent. */
export function PressedCornerFlower({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none h-12 w-12 opacity-80 ${className}`.trim()}
      fill="none"
    >
      <path
        d="M12 54 C20 40 30 28 42 18"
        stroke="var(--color-deep-sage)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 42 C14 38 14 30 22 30 C24 34 24 38 22 42 Z"
        fill="var(--color-sage)"
      />
      <path
        d="M30 32 C38 30 42 36 36 41 C32 39 30 36 30 32 Z"
        fill="var(--color-sage)"
      />
      <circle cx="42" cy="18" r="4" fill="var(--color-sun)" />
      <circle cx="36" cy="16" r="4" fill="var(--color-blush)" opacity="0.9" />
      <circle cx="44" cy="12" r="4" fill="var(--color-rose)" opacity="0.88" />
      <circle cx="48" cy="19" r="4" fill="var(--color-blush)" opacity="0.9" />
      <circle cx="41" cy="24" r="3.8" fill="var(--color-rose)" opacity="0.88" />
    </svg>
  );
}

/** Fountain pen resting diagonally on the diary corner. */
export function RestingPen({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 44"
      className={`pointer-events-none h-10 w-32 drop-shadow-sm ${className}`.trim()}
    >
      <g transform="rotate(-12 70 22)">
        <rect
          x="16"
          y="15"
          width="96"
          height="13"
          rx="6"
          fill="var(--color-deep-sage)"
          stroke="var(--color-ink)"
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        <rect x="34" y="16.5" width="30" height="4" rx="2" fill="var(--color-sun)" opacity="0.85" />
        <rect x="86" y="15" width="7" height="13" fill="var(--color-sun)" />
        <polygon points="112,16 112,27 132,21.5" fill="var(--color-sun)" />
        <circle cx="131" cy="21.5" r="1.4" fill="var(--color-ink)" />
      </g>
    </svg>
  );
}

/** Interest doodles for "Things I love" (book, camera, music note, pen). */
export function InterestDoodle({ interest }: { interest: string }) {
  const key = interest.toLowerCase();

  if (key.includes('read')) {
    return (
      <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0">
        <path
          d="M4 7 Q9 5 14 8 V22 Q9 19 4 21 Z"
          fill="var(--color-paper)"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M24 7 Q19 5 14 8 V22 Q19 19 24 21 Z"
          fill="var(--color-cream)"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes('photo')) {
    return (
      <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0">
        <rect
          x="4"
          y="8"
          width="20"
          height="14"
          rx="3.5"
          fill="var(--color-blush)"
          stroke="var(--text-primary)"
          strokeWidth="1.6"
        />
        <rect x="10" y="5" width="8" height="3.5" rx="1.5" fill="var(--color-wood)" />
        <circle
          cx="14"
          cy="15"
          r="4.2"
          fill="var(--color-cream)"
          stroke="var(--text-primary)"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (key.includes('music')) {
    return (
      <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0">
        <path
          d="M11 19V7L22 5V17"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="19.5" r="3" fill="var(--color-rose)" stroke="var(--text-primary)" strokeWidth="1.4" />
        <circle cx="19.5" cy="17.5" r="3" fill="var(--color-sun)" stroke="var(--text-primary)" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0">
      <path
        d="M6 22 L10 21 L22 9 L19 6 L7 18 Z"
        fill="var(--color-sage)"
        stroke="var(--text-primary)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16.5 8.5 L19.5 11.5" stroke="var(--text-primary)" strokeWidth="1.5" />
    </svg>
  );
}

/** Cozy desk mug & leaf illustration for Page 2 ("Currently"). */
export function CurrentlyDeskDoodle() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 96" className="h-24 w-28">
      <ellipse cx="60" cy="76" rx="34" ry="7" fill="var(--color-paper)" />
      <rect
        x="38"
        y="42"
        width="40"
        height="31"
        rx="8"
        fill="var(--color-cream)"
        stroke="var(--text-primary)"
        strokeWidth="2"
      />
      <path
        d="M78 49 C89 49 89 65 78 65"
        fill="none"
        stroke="var(--text-primary)"
        strokeWidth="2"
      />
      <path
        d="M50 34 Q47 25 53 18 M62 32 Q59 23 65 16"
        fill="none"
        stroke="var(--color-deep-sage)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22 68 C24 54 34 48 40 54 C36 64 28 68 22 68 Z"
        fill="var(--color-sage)"
      />
    </svg>
  );
}
