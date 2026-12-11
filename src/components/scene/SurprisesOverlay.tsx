import { SURPRISES, type SurpriseId } from './surprisesConfig';

export interface SurprisesOverlayProps {
  isNight: boolean;
  onTriggerSurprise: (id: SurpriseId) => void;
  onHoverSurprise: (id: SurpriseId | null) => void;
}

/**
 * Accessible <button> overlays for the 6 decorative hidden surprises inside the
 * 1600x1000 SVG room scene. Placed after HotspotOverlay so main section Tab
 * order remains unobstructed.
 */
export function SurprisesOverlay({
  isNight,
  onTriggerSurprise,
  onHoverSurprise,
}: SurprisesOverlayProps) {
  return (
    <foreignObject
      x="0"
      y="0"
      width="1600"
      height="1000"
      className="pointer-events-none overflow-visible"
    >
      <div className="relative h-full w-full">
        {SURPRISES.map((surprise) => {
          if (surprise.nightOnly && !isNight) {
            return null;
          }

          return (
            <button
              key={surprise.id}
              type="button"
              data-surprise-button={surprise.id}
              aria-label={surprise.ariaLabel}
              onClick={() => onTriggerSurprise(surprise.id)}
              onMouseEnter={() => onHoverSurprise(surprise.id)}
              onMouseLeave={() => onHoverSurprise(null)}
              onFocus={() => onHoverSurprise(surprise.id)}
              onBlur={() => onHoverSurprise(null)}
              style={{
                left: `${surprise.bounds.x}px`,
                top: `${surprise.bounds.y}px`,
                width: `${surprise.bounds.width}px`,
                height: `${surprise.bounds.height}px`,
              }}
              className="focus-ring pointer-events-auto absolute cursor-pointer rounded-[12px] border-2 border-transparent bg-transparent transition-colors focus-visible:border-[var(--color-deep-sage)]"
            />
          );
        })}
      </div>
    </foreignObject>
  );
}
