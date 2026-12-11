import { Hotspot } from './Hotspot';

export interface WindowViewProps {
  isNight?: boolean;
  shootingStarKey?: number | null;
  isMoonHovered?: boolean;
}

/**
 * Layer 2: Wooden-framed window overlooking sky, drifting clouds, occasional
 * birds, layered green hills, a path, and night stars/moon + shooting star.
 */
export function WindowView({
  isNight = false,
  shootingStarKey = null,
  isMoonHovered = false,
}: WindowViewProps) {
  return (
    <g id="layer-window-view">
      <Hotspot sectionId="journey">
        {/* Outer soft shadow */}
        <rect
          x="110"
          y="116"
          width="336"
          height="334"
          rx="16"
          fill="var(--color-ink)"
          opacity="0.1"
        />

        {/* Window exterior clipped to glass opening */}
        <g clipPath="url(#window-glass-clip)">
          {/* Separate sky group with smooth 1.2s Day <-> Night crossfade */}
          <g data-layer="sky">
            <rect
              x="130"
              y="135"
              width="295"
              height="295"
              fill="url(#window-sky-day)"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 0 : 1 }}
            />
            <rect
              x="130"
              y="135"
              width="295"
              height="295"
              fill="url(#window-sky-night)"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 1 : 0 }}
            />

            {/* Day Sun */}
            <g
              data-layer="celestial-day"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 0 : 1 }}
            >
              <circle
                cx="352"
                cy="184"
                r="34"
                fill="var(--color-sun)"
                opacity="0.34"
              />
              <circle cx="352" cy="184" r="22" fill="var(--color-sun)" />
            </g>

            {/* Night Moon & Twinkling Stars */}
            <g
              data-layer="celestial-night"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 1 : 0 }}
            >
              <g
                style={{
                  filter:
                    isNight && isMoonHovered
                      ? 'url(#hotspot-warm-glow)'
                      : undefined,
                }}
              >
                <circle
                  cx="354"
                  cy="184"
                  r="24"
                  fill="var(--color-moon)"
                  opacity="0.92"
                />
                <circle cx="364" cy="178" r="20" fill="#1E2540" />
              </g>
              <g fill="var(--color-moon)">
                <circle cx="176" cy="176" r="2.2" className="anim-star" />
                <circle
                  cx="212"
                  cy="196"
                  r="1.7"
                  className="anim-star"
                  style={{ animationDelay: '-1.1s' }}
                />
                <circle
                  cx="248"
                  cy="164"
                  r="2.1"
                  className="anim-star"
                  style={{ animationDelay: '-2.3s' }}
                />
                <circle
                  cx="294"
                  cy="182"
                  r="1.8"
                  className="anim-star"
                  style={{ animationDelay: '-0.6s' }}
                />
                <circle
                  cx="322"
                  cy="212"
                  r="1.5"
                  className="anim-star"
                  style={{ animationDelay: '-1.9s' }}
                />
                <circle
                  cx="164"
                  cy="216"
                  r="1.6"
                  className="anim-star"
                  style={{ animationDelay: '-2.9s' }}
                />
              </g>

              {/* Night-only shooting star triggered by clicking moon/stars */}
              {isNight && shootingStarKey ? (
                <g key={shootingStarKey} className="anim-shooting-star">
                  <line
                    x1="395"
                    y1="152"
                    x2="435"
                    y2="128"
                    stroke="var(--color-lamp)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle cx="395" cy="152" r="4" fill="var(--color-moon)" />
                </g>
              ) : null}
            </g>
          </g>

          {/* Separate clouds group for smooth horizontal drift */}
          <g
            data-layer="clouds"
            fill={isNight ? 'var(--color-moon)' : 'var(--color-cream)'}
            className="room-crossfade-layer"
            style={{ opacity: isNight ? 0.16 : 0.88 }}
          >
            <g className="anim-cloud-slow">
              <g transform="translate(148 176)">
                <ellipse cx="26" cy="18" rx="24" ry="12" />
                <ellipse cx="46" cy="14" rx="20" ry="14" />
                <ellipse cx="66" cy="19" rx="18" ry="11" />
              </g>
            </g>
            <g className="anim-cloud-medium">
              <g transform="translate(140 218)">
                <ellipse cx="22" cy="14" rx="20" ry="10" />
                <ellipse cx="40" cy="10" rx="18" ry="12" />
                <ellipse cx="56" cy="15" rx="15" ry="9" />
              </g>
            </g>
          </g>

          {/* Occasional daytime birds crossing the sky */}
          <g
            data-layer="birds"
            className="room-crossfade-layer"
            style={{ opacity: isNight ? 0 : 1 }}
          >
            <g transform="translate(125 224)">
              <g className="anim-bird-cross">
                <path
                  d="M0 4 Q5 -2 10 4 Q15 -2 20 4"
                  fill="none"
                  stroke="var(--color-ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="anim-bird-wing"
                />
              </g>
            </g>
            <g transform="translate(125 238)">
              <g className="anim-bird-cross-delayed">
                <path
                  d="M0 3 Q4 -2 8 3 Q12 -2 16 3"
                  fill="none"
                  stroke="var(--color-ink)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  className="anim-bird-wing"
                />
              </g>
            </g>
          </g>

          {/* Distant rolling hills, trees, and winding path */}
          <g data-layer="landscape">
            <path
              d="M126 322 Q205 276 286 306 T432 296 L432 436 L126 436 Z"
              fill={isNight ? '#394D4B' : 'var(--color-sage)'}
              opacity="0.88"
            />
            <g
              fill={isNight ? '#2F423E' : 'var(--color-deep-sage)'}
              opacity="0.85"
            >
              <circle cx="176" cy="292" r="13" />
              <circle cx="192" cy="296" r="10" />
              <circle cx="364" cy="288" r="14" />
              <circle cx="382" cy="292" r="11" />
              <circle cx="398" cy="296" r="9" />
            </g>
            <path
              d="M126 346 Q220 318 310 344 T432 336 L432 436 L126 436 Z"
              fill={isNight ? 'var(--color-night-sage)' : 'var(--color-deep-sage)'}
            />
            <path
              d="M126 382 Q245 352 432 384 L432 436 L126 436 Z"
              fill={isNight ? '#3D5547' : '#86A17E'}
            />
            <path
              d="M276 434 C282 404, 242 392, 256 372 C268 354, 304 348, 294 328"
              fill="none"
              stroke={isNight ? 'var(--color-moon)' : 'var(--color-paper)'}
              strokeWidth="16"
              strokeLinecap="round"
              opacity={isNight ? 0.35 : 0.85}
            />
            <path
              d="M276 434 C282 404, 242 392, 256 372 C268 354, 304 348, 294 328"
              fill="none"
              stroke={isNight ? 'var(--color-moon)' : 'var(--color-cream)'}
              strokeWidth="8"
              strokeLinecap="round"
              opacity={isNight ? 0.25 : 0.65}
            />
            <g>
              <rect
                x="160"
                y="344"
                width="7"
                height="32"
                rx="3"
                fill="var(--color-dark-wood)"
              />
              <circle
                cx="164"
                cy="332"
                r="20"
                fill={isNight ? '#354A40' : '#64825F'}
              />
              <circle
                cx="176"
                cy="340"
                r="14"
                fill={isNight ? '#415A4D' : 'var(--color-sage)'}
              />
            </g>

            {/* Fireflies in the hills at night */}
            <g
              data-layer="hill-fireflies"
              className="room-crossfade-layer"
              style={{ opacity: isNight ? 1 : 0 }}
            >
              <circle
                cx="206"
                cy="368"
                r="2.8"
                fill="var(--color-lamp)"
                className="anim-hill-firefly"
              />
              <circle
                cx="248"
                cy="392"
                r="2.4"
                fill="var(--color-lamp)"
                className="anim-hill-firefly"
                style={{ animationDelay: '-1.5s' }}
              />
              <circle
                cx="318"
                cy="358"
                r="2.8"
                fill="var(--color-lamp)"
                className="anim-hill-firefly"
                style={{ animationDelay: '-2.8s' }}
              />
              <circle
                cx="362"
                cy="386"
                r="2.2"
                fill="var(--color-lamp)"
                className="anim-hill-firefly"
                style={{ animationDelay: '-3.7s' }}
              />
              <circle
                cx="388"
                cy="344"
                r="2.5"
                fill="var(--color-lamp)"
                className="anim-hill-firefly"
                style={{ animationDelay: '-0.9s' }}
              />
            </g>
          </g>
        </g>

        {/* Wooden mullions */}
        <g stroke="var(--wood-base)" strokeWidth="10" strokeLinecap="round">
          <line x1="278" y1="135" x2="278" y2="430" />
          <line x1="130" y1="282" x2="425" y2="282" />
        </g>
        <g stroke="var(--wood-grain)" strokeWidth="2" opacity="0.45">
          <line x1="278" y1="135" x2="278" y2="430" />
          <line x1="130" y1="282" x2="425" y2="282" />
        </g>

        {/* Outer wooden window frame */}
        <rect
          x="116"
          y="122"
          width="324"
          height="322"
          rx="14"
          fill="none"
          stroke="url(#wood-grain-pattern)"
          strokeWidth="24"
        />
        <rect
          x="116"
          y="122"
          width="324"
          height="322"
          rx="14"
          fill="none"
          stroke="var(--wood-grain)"
          strokeWidth="2.5"
          opacity="0.55"
        />

        {/* Soft curtains */}
        <path
          d="M124 130 Q176 154 148 250 Q138 200 124 185 Z"
          fill="var(--color-blush)"
          opacity="0.55"
        />
        <path
          d="M432 130 Q380 154 408 250 Q418 200 432 185 Z"
          fill="var(--color-blush)"
          opacity="0.55"
        />

        {/* Deep wooden windowsill */}
        <rect
          x="98"
          y="436"
          width="360"
          height="22"
          rx="8"
          fill="url(#wood-grain-pattern)"
          stroke="var(--wood-grain)"
          strokeWidth="2"
        />
        <rect
          x="104"
          y="456"
          width="348"
          height="7"
          rx="3"
          fill="var(--wood-grain)"
          opacity="0.35"
        />
      </Hotspot>
    </g>
  );
}
