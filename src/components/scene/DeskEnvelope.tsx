import { Hotspot } from './Hotspot';

/** Layer 7: Small cream envelope with a rose wax seal, leaning on the desk flower pot. */
export function DeskEnvelope() {
  return (
    <g id="layer-desk-envelope">
      <Hotspot sectionId="contact">
        <g transform="translate(1014 552) rotate(-8 34 22)">
          {/* Soft shadow on tabletop */}
          <ellipse
            cx="36"
            cy="44"
            rx="32"
            ry="5.5"
            fill="var(--color-ink)"
            opacity="0.16"
          />
          {/* Envelope body */}
          <rect
            x="4"
            y="6"
            width="64"
            height="40"
            rx="5"
            fill="url(#paper-gradient)"
            stroke="var(--border-paper)"
            strokeWidth="1.5"
          />
          {/* Envelope fold flap */}
          <path
            d="M5 8 L36 28 L67 8"
            fill="none"
            stroke="var(--color-wood)"
            strokeWidth="1.5"
            opacity="0.55"
          />
          {/* Rose wax seal */}
          <circle cx="36" cy="27" r="7.5" fill="var(--color-rose)" />
          <circle
            cx="36"
            cy="27"
            r="4.5"
            fill="none"
            stroke="var(--color-cream)"
            strokeWidth="1"
            opacity="0.7"
          />
        </g>
      </Hotspot>
    </g>
  );
}
