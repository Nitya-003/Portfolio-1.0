/** Shared SVG definitions: paper/wood gradients, wallpaper pattern, and glow filters. */
export function SceneDefs() {
  return (
    <defs>
      {/* Warm soft outline glow for hovered/focused hotspots */}
      <filter id="hotspot-warm-glow" x="-14%" y="-14%" width="128%" height="128%">
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="8"
          floodColor="#FFD58A"
          floodOpacity="0.9"
        />
        <feDropShadow
          dx="0"
          dy="6"
          stdDeviation="8"
          floodColor="#4A3F36"
          floodOpacity="0.2"
        />
      </filter>

      {/* Soft ambient shadow for furniture and frames */}
      <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow
          dx="0"
          dy="6"
          stdDeviation="7"
          floodColor="#4A3F36"
          floodOpacity="0.16"
        />
      </filter>

      {/* Wallpaper pattern of tiny sage leaves */}
      <pattern
        id="sage-leaf-wallpaper"
        width="120"
        height="120"
        patternUnits="userSpaceOnUse"
      >
        <g fill="var(--color-sage)" opacity="0.22">
          <path d="M24 28 C28 16, 38 14, 40 24 C38 32, 28 34, 24 28 Z" />
          <path d="M24 28 C16 24, 14 14, 24 12 C30 16, 30 24, 24 28 Z" />
          <path d="M84 74 C92 64, 102 66, 100 76 C96 84, 88 82, 84 74 Z" />
          <path d="M84 74 C76 68, 78 58, 86 58 C92 62, 90 70, 84 74 Z" />
          <circle cx="56" cy="96" r="2.2" />
          <circle cx="96" cy="24" r="1.8" />
        </g>
      </pattern>

      {/* Wood grain pattern for desk, shelf, and window frame */}
      <pattern
        id="wood-grain-pattern"
        width="160"
        height="40"
        patternUnits="userSpaceOnUse"
      >
        <rect width="160" height="40" fill="var(--wood-base)" />
        <path
          d="M0 10 Q40 6 80 11 T160 9 M0 24 Q55 28 110 22 T160 25 M0 35 Q45 32 95 36 T160 34"
          fill="none"
          stroke="var(--wood-grain)"
          strokeWidth="1.6"
          opacity="0.22"
        />
      </pattern>

      {/* Wood plank floor pattern */}
      <pattern
        id="wood-floor-pattern"
        width="260"
        height="68"
        patternUnits="userSpaceOnUse"
      >
        <rect width="260" height="68" fill="var(--wood-base)" />
        <rect width="260" height="34" fill="var(--color-wood)" opacity="0.18" />
        <path
          d="M0 34 H260 M0 68 H260 M130 0 V34 M40 34 V68 M210 34 V68"
          stroke="var(--wood-grain)"
          strokeWidth="1.5"
          opacity="0.32"
        />
        <path
          d="M12 16 Q64 12 118 17 M145 20 Q195 24 248 18 M55 51 Q115 47 185 52"
          fill="none"
          stroke="var(--wood-grain)"
          strokeWidth="1.2"
          opacity="0.18"
        />
      </pattern>

      {/* Wall gradient (cream in Day, deep-navy in Night) */}
      <linearGradient id="wall-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--bg-canvas)" />
        <stop offset="100%" stopColor="var(--bg-surface)" />
      </linearGradient>

      {/* Sky gradient inside window */}
      <linearGradient id="window-sky-day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-sky)" />
        <stop offset="68%" stopColor="#DFF1F3" />
        <stop offset="100%" stopColor="var(--color-cream)" />
      </linearGradient>

      <linearGradient id="window-sky-night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1B2138" />
        <stop offset="65%" stopColor="var(--color-deep-navy)" />
        <stop offset="100%" stopColor="var(--color-dusk)" />
      </linearGradient>

      {/* Desk lamp warm cone gradient */}
      <radialGradient id="lamp-glow" cx="50%" cy="15%" r="75%">
        <stop offset="0%" stopColor="var(--color-sun)" stopOpacity="0.48" />
        <stop offset="55%" stopColor="var(--color-lamp)" stopOpacity="0.18" />
        <stop offset="100%" stopColor="var(--color-lamp)" stopOpacity="0" />
      </radialGradient>

      {/* Laptop screen glow */}
      <radialGradient id="laptop-screen-glow" cx="50%" cy="50%" r="65%">
        <stop offset="0%" stopColor="var(--color-sky)" stopOpacity="0.72" />
        <stop offset="65%" stopColor="var(--color-cream)" stopOpacity="0.28" />
        <stop offset="100%" stopColor="var(--color-sky)" stopOpacity="0" />
      </radialGradient>

      {/* Window sunbeam gradient */}
      <linearGradient id="sunbeam-gradient" x1="0%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="var(--color-sun)" stopOpacity="0.28" />
        <stop offset="55%" stopColor="var(--color-cream)" stopOpacity="0.14" />
        <stop offset="100%" stopColor="var(--color-cream)" stopOpacity="0" />
      </linearGradient>

      {/* Paper card surface gradient */}
      <linearGradient id="paper-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--color-cream)" />
        <stop offset="100%" stopColor="var(--color-paper)" />
      </linearGradient>

      {/* Window clip path */}
      <clipPath id="window-glass-clip">
        <rect x="130" y="135" width="295" height="295" rx="10" />
      </clipPath>
    </defs>
  );
}
