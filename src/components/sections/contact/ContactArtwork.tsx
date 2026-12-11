import { motion } from 'framer-motion';

/** Animated envelope header whose flap opens to reveal the letter and wax seal. */
export function OpeningEnvelopeBanner({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 320 132"
        className="h-28 w-full overflow-visible drop-shadow-sm"
      >
        {/* Envelope back interior */}
        <rect
          x="24"
          y="42"
          width="272"
          height="84"
          rx="10"
          fill="var(--color-wood)"
          opacity="0.32"
        />

        {/* Animated top flap (opens upward cleanly without 3D transforms) */}
        <motion.path
          d="M24 44 L160 104 L296 44 L296 40 C296 34 290 30 284 30 H36 C30 30 24 34 24 40 Z"
          fill="var(--color-paper)"
          stroke="var(--border-paper)"
          strokeWidth="2"
          style={{ transformOrigin: '160px 42px' }}
          initial={
            reducedMotion
              ? { scaleY: -0.75, opacity: 0.9 }
              : { scaleY: 1, opacity: 1 }
          }
          animate={{ scaleY: -0.75, opacity: 0.92 }}
          transition={
            reducedMotion
              ? { duration: 0.15 }
              : { duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
        />

        {/* Cream letter peeking up out of envelope */}
        <motion.g
          initial={reducedMotion ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={
            reducedMotion
              ? { duration: 0.15 }
              : { duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <rect
            x="44"
            y="18"
            width="232"
            height="86"
            rx="8"
            fill="var(--color-cream)"
            stroke="var(--border-paper)"
            strokeWidth="1.8"
          />
          <line
            x1="68"
            y1="40"
            x2="168"
            y2="40"
            stroke="var(--color-sage)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          <line
            x1="68"
            y1="54"
            x2="232"
            y2="54"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.22"
          />
          <line
            x1="68"
            y1="67"
            x2="206"
            y2="67"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.22"
          />
        </motion.g>

        {/* Envelope front pocket */}
        <path
          d="M24 44 L160 102 L296 44 V116 C296 122 291 126 285 126 H35 C29 126 24 122 24 116 Z"
          fill="var(--bg-surface)"
          stroke="var(--border-paper)"
          strokeWidth="2"
        />
        <path
          d="M24 118 L112 78 M296 118 L208 78"
          stroke="var(--border-paper)"
          strokeWidth="1.5"
          opacity="0.65"
        />

        {/* Rose wax seal */}
        <g transform="translate(160 94)">
          <circle cx="0" cy="0" r="17" fill="var(--color-rose)" />
          <circle
            cx="0"
            cy="0"
            r="12"
            fill="none"
            stroke="var(--color-cream)"
            strokeWidth="1.4"
            opacity="0.72"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            fill="var(--color-cream)"
            fontSize="14"
            fontFamily="var(--font-accent)"
            fontWeight="700"
          >
            N
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Decorative wax seal crest for the letter header. */
export function WaxSealBadge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      className="h-11 w-11 shrink-0 drop-shadow-sm"
    >
      <path
        d="M22 3 C26 3 28 6 32 6 C36 6 38 10 40 13 C42 17 40 21 41 24 C41 28 38 31 36 35 C34 38 30 39 26 40 C22 42 18 40 14 39 C10 38 7 35 5 31 C3 27 4 23 3 19 C3 15 6 12 8 9 C11 6 15 4 19 3 Z"
        fill="var(--color-rose)"
      />
      <circle
        cx="22"
        cy="22"
        r="12.5"
        fill="none"
        stroke="var(--color-cream)"
        strokeWidth="1.5"
        opacity="0.75"
      />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill="var(--color-cream)"
        fontSize="16"
        fontFamily="var(--font-accent)"
        fontWeight="700"
      >
        N
      </text>
    </svg>
  );
}

/** Paper plane icon used for send animation and button motif. */
export function PaperPlaneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4Z" />
    </svg>
  );
}
