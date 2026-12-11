export interface WallAndFloorProps {
  showRugNote?: boolean;
  isRugNoteHovered?: boolean;
}

/** Layer 1: Cream/Night wall with subtle sage leaf wallpaper, baseboard, wooden floor, woven rug, and hidden rug note. */
export function WallAndFloor({
  showRugNote = false,
  isRugNoteHovered = false,
}: WallAndFloorProps) {
  return (
    <g id="layer-wall-and-floor">
      {/* Back wall */}
      <rect x="0" y="0" width="1600" height="684" fill="url(#wall-gradient)" />
      <rect
        x="0"
        y="0"
        width="1600"
        height="684"
        fill="url(#sage-leaf-wallpaper)"
      />

      {/* Soft ambient wall shadow near ceiling */}
      <rect
        x="0"
        y="0"
        width="1600"
        height="42"
        fill="var(--color-ink)"
        opacity="0.04"
      />

      {/* Baseboard trim */}
      <rect
        x="0"
        y="664"
        width="1600"
        height="20"
        fill="var(--bg-surface)"
        stroke="var(--border-paper)"
        strokeWidth="1.5"
      />
      <line
        x1="0"
        y1="670"
        x2="1600"
        y2="670"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />

      {/* Wooden plank floor */}
      <rect
        x="0"
        y="684"
        width="1600"
        height="316"
        fill="url(#wood-floor-pattern)"
      />
      <rect
        x="0"
        y="684"
        width="1600"
        height="28"
        fill="var(--color-ink)"
        opacity="0.14"
      />

      {/* Tiny hidden paper note corner peeking under the left edge of the rug */}
      <g
        id="hidden-rug-note"
        transform={`translate(${isRugNoteHovered ? 506 : 512} ${isRugNoteHovered ? 892 : 896}) rotate(${isRugNoteHovered ? -14 : -8})`}
        className="transition-transform duration-200"
        style={{
          filter: isRugNoteHovered ? 'url(#hotspot-warm-glow)' : undefined,
        }}
      >
        <rect
          x="0"
          y="0"
          width="48"
          height="28"
          rx="3"
          fill="var(--color-cream)"
          stroke="var(--border-paper)"
          strokeWidth="1.5"
        />
        <line
          x1="8"
          y1="14"
          x2="34"
          y2="14"
          stroke="var(--color-deep-sage)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* Cozy woven rug */}
      <g id="floor-rug" filter="url(#soft-shadow)">
        <g stroke="var(--color-cream)" strokeWidth="2.5" opacity="0.72">
          <line x1="472" y1="818" x2="454" y2="822" />
          <line x1="468" y1="836" x2="448" y2="838" />
          <line x1="465" y1="854" x2="445" y2="855" />
          <line x1="466" y1="872" x2="446" y2="874" />
          <line x1="470" y1="890" x2="452" y2="893" />
          <line x1="1108" y1="818" x2="1126" y2="822" />
          <line x1="1112" y1="836" x2="1132" y2="838" />
          <line x1="1115" y1="854" x2="1135" y2="855" />
          <line x1="1114" y1="872" x2="1134" y2="874" />
          <line x1="1110" y1="890" x2="1128" y2="893" />
        </g>

        <ellipse
          cx="790"
          cy="860"
          rx="326"
          ry="98"
          fill="var(--color-paper)"
          stroke="var(--color-sage)"
          strokeWidth="6"
        />
        <ellipse
          cx="790"
          cy="860"
          rx="294"
          ry="82"
          fill="var(--color-blush)"
          opacity="0.75"
        />
        <ellipse
          cx="790"
          cy="860"
          rx="246"
          ry="64"
          fill="var(--color-cream)"
          opacity="0.72"
          stroke="var(--color-rose)"
          strokeWidth="2.5"
          strokeDasharray="10 8"
        />
        <ellipse
          cx="790"
          cy="860"
          rx="188"
          ry="44"
          fill="var(--color-sage)"
          opacity="0.34"
        />
      </g>

      {/* Revealed secret rug paper note */}
      {showRugNote ? (
        <g transform="translate(430 828)" filter="url(#soft-shadow)">
          <rect
            x="0"
            y="0"
            width="196"
            height="48"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-paper)"
            strokeWidth="2"
          />
          <text
            x="98"
            y="30"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontFamily="var(--font-accent)"
            fontSize="22"
            fontWeight="700"
          >
            Thanks for exploring!
          </text>
        </g>
      ) : null}
    </g>
  );
}
