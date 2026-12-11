import { Hotspot } from './Hotspot';

export interface DeskItemsProps {
  isNight?: boolean;
  teaActive?: boolean;
  isTeaHovered?: boolean;
}

/**
 * Layer 5: Wooden desk with warm desk lamp, steaming tea cup, glowing laptop
 * (Projects hotspot), stack of books, and desk flower pot.
 */
export function DeskItems({
  isNight = false,
  teaActive = false,
  isTeaHovered = false,
}: DeskItemsProps) {
  return (
    <g id="layer-desk-items">
      {/* Wooden desk structure */}
      <g id="wooden-desk" filter="url(#soft-shadow)">
        <rect
          x="442"
          y="618"
          width="24"
          height="218"
          rx="6"
          fill="var(--color-dark-wood)"
        />
        <rect
          x="1062"
          y="618"
          width="24"
          height="218"
          rx="6"
          fill="var(--color-dark-wood)"
        />

        <rect
          x="874"
          y="614"
          width="194"
          height="148"
          rx="6"
          fill="url(#wood-grain-pattern)"
          stroke="var(--wood-grain)"
          strokeWidth="2"
        />
        {[628, 696].map((drawerY) => (
          <g key={drawerY}>
            <rect
              x="890"
              y={drawerY}
              width="162"
              height="54"
              rx="5"
              fill="var(--wood-base)"
              stroke="var(--wood-grain)"
              strokeWidth="1.6"
              opacity="0.88"
            />
            <circle cx="971" cy={drawerY + 27} r="5.5" fill="var(--color-sun)" />
          </g>
        ))}

        <rect
          x="462"
          y="614"
          width="414"
          height="26"
          fill="var(--color-dark-wood)"
          opacity="0.92"
        />

        <rect
          x="422"
          y="584"
          width="686"
          height="34"
          rx="10"
          fill="url(#wood-grain-pattern)"
          stroke="var(--wood-grain)"
          strokeWidth="2.5"
        />
        <line
          x1="432"
          y1="590"
          x2="1098"
          y2="590"
          stroke="var(--color-cream)"
          strokeWidth="1.5"
          opacity="0.28"
        />
      </g>

      {/* Desk lamp with warm cone glow (main warm light source at night) */}
      <g id="desk-lamp">
        <ellipse
          cx="525"
          cy="562"
          rx={isNight ? 210 : 84}
          ry={isNight ? 132 : 64}
          fill="url(#lamp-glow)"
          className="room-crossfade-layer"
          style={{ opacity: isNight ? 1 : 0.36 }}
        />
        <ellipse cx="464" cy="586" rx="22" ry="6.5" fill="var(--color-dark-wood)" />
        <path
          d="M464 584 L454 504 L488 468"
          fill="none"
          stroke="var(--color-sun)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="454" cy="504" r="5" fill="var(--color-dark-wood)" />
        <path
          d="M472 464 C484 452 508 456 516 474 L484 490 Z"
          fill="var(--color-sage)"
          stroke="var(--color-deep-sage)"
          strokeWidth="2"
        />
        <ellipse
          cx="500"
          cy="482"
          rx="14"
          ry="5"
          transform="rotate(-24 500 482)"
          fill="var(--color-lamp)"
          opacity="0.96"
        />
      </g>

      {/* Ceramic tea cup on saucer with rising steam */}
      <g
        id="desk-tea-cup"
        transform={`translate(576 ${isTeaHovered ? 552 : 556})`}
        className="transition-transform duration-150"
        style={{ filter: isTeaHovered ? 'url(#hotspot-warm-glow)' : undefined }}
      >
        <ellipse cx="20" cy="30" rx="18" ry="4.5" fill="var(--color-paper)" />
        <rect
          x="7"
          y="10"
          width="26"
          height="19"
          rx="6"
          fill="var(--color-cream)"
          stroke="var(--color-blush)"
          strokeWidth="2"
        />
        <path
          d="M33 14 C40 14 40 24 33 24"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="3"
        />
        <path
          d="M15 5 Q12 -1 16 -7"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="anim-steam"
        />
        <path
          d="M24 4 Q21 -2 25 -8"
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="anim-steam-delayed"
        />
        {teaActive ? (
          <g>
            <path
              d="M19 3 Q16 -5 21 -12"
              fill="none"
              stroke="var(--color-cream)"
              strokeWidth="2"
              strokeLinecap="round"
              className="anim-steam"
            />
            <g transform="translate(-44 -52)" filter="url(#soft-shadow)">
              <rect
                x="0"
                y="0"
                width="126"
                height="34"
                rx="10"
                fill="var(--bg-surface)"
                stroke="var(--border-paper)"
                strokeWidth="1.8"
              />
              <text
                x="63"
                y="22"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontFamily="var(--font-accent)"
                fontSize="20"
                fontWeight="700"
              >
                Take a break
              </text>
            </g>
          </g>
        ) : null}
      </g>

      {/* Interactive Laptop (Projects hotspot) */}
      <Hotspot sectionId="projects">
        <g id="desk-laptop">
          <ellipse
            cx="713"
            cy="542"
            rx={isNight ? 132 : 90}
            ry={isNight ? 84 : 56}
            fill="url(#laptop-screen-glow)"
            className="anim-glow-pulse room-crossfade-layer"
            style={{ opacity: isNight ? 1 : 0.56 }}
          />
          <rect
            x="646"
            y="498"
            width="134"
            height="82"
            rx="8"
            fill="var(--color-paper)"
            stroke="var(--color-dark-wood)"
            strokeWidth="2.5"
          />
          <rect
            x="653"
            y="505"
            width="120"
            height="68"
            rx="4"
            fill={isNight ? 'var(--color-deep-navy)' : '#2F3B4D'}
          />
          <rect
            x="662"
            y="514"
            width="46"
            height="6"
            rx="3"
            fill="var(--color-sun)"
            opacity="0.9"
          />
          <rect
            x="662"
            y="526"
            width="76"
            height="5"
            rx="2.5"
            fill="var(--color-sky)"
            opacity="0.85"
          />
          <rect
            x="662"
            y="536"
            width="58"
            height="5"
            rx="2.5"
            fill="var(--color-sage)"
            opacity="0.85"
          />
          <rect
            x="662"
            y="548"
            width="96"
            height="16"
            rx="3"
            fill="var(--color-blush)"
            opacity="0.28"
          />
          <path
            d="M636 580 H790 L798 594 H628 Z"
            fill="var(--color-cream)"
            stroke="var(--color-dark-wood)"
            strokeWidth="2"
          />
          <rect
            x="694"
            y="584"
            width="38"
            height="4"
            rx="2"
            fill="var(--color-wood)"
            opacity="0.7"
          />
        </g>
      </Hotspot>

      {/* Stack of books on right side of desk */}
      <g id="desk-book-stack" transform="translate(942 542)">
        <rect x="0" y="30" width="66" height="14" rx="3" fill="var(--color-deep-sage)" />
        <rect x="4" y="16" width="60" height="14" rx="3" fill="var(--color-rose)" />
        <rect x="10" y="2" width="52" height="14" rx="3" fill="var(--color-sun)" />
        <rect x="18" y="34" width="28" height="4" rx="2" fill="var(--color-cream)" opacity="0.65" />
        <rect x="16" y="20" width="24" height="4" rx="2" fill="var(--color-cream)" opacity="0.65" />
      </g>

      {/* Small terracotta desk flower pot with swaying leaves */}
      <g id="desk-flower-pot" transform="translate(1042 512)">
        <g className="anim-sway-bottom anim-sway-phase-2">
          <path
            d="M28 48 C18 30 6 34 8 20 C20 20 26 34 28 48 Z"
            fill="var(--color-sage)"
          />
          <path
            d="M28 48 C38 28 50 32 48 16 C36 16 32 32 28 48 Z"
            fill="var(--color-deep-sage)"
          />
          <path
            d="M28 48 C25 26 28 12 34 20 C36 28 32 38 28 48 Z"
            fill="var(--color-sage)"
          />
          <circle cx="14" cy="22" r="4" fill="var(--color-blush)" />
          <circle cx="42" cy="18" r="4.5" fill="var(--color-sun)" />
        </g>
        <path d="M12 48 H44 L40 78 H16 Z" fill="var(--color-rose)" />
        <rect x="9" y="42" width="38" height="8" rx="3" fill="var(--color-blush)" />
      </g>
    </g>
  );
}
