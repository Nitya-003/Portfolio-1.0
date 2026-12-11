import type { ReactNode } from 'react';

type PanelElement = 'div' | 'section' | 'article' | 'aside';
type PanelAccent = 'none' | 'washi-tape' | 'pin';
type PanelPadding = 'none' | 'sm' | 'md' | 'lg';

export interface PanelProps {
  children?: ReactNode;
  as?: PanelElement;
  accent?: PanelAccent;
  torn?: boolean;
  padding?: PanelPadding;
  className?: string;
}

const PADDING_CLASSES: Record<PanelPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/** Parchment surface primitive with optional craft accent (washi tape or pushpin). */
export function Panel({
  children,
  as: Component = 'div',
  accent = 'none',
  torn = false,
  padding = 'md',
  className = '',
}: PanelProps) {
  return (
    <Component
      className={`paper ${torn ? 'paper-torn' : ''} ${PADDING_CLASSES[padding]} ${className}`.trim()}
    >
      {accent === 'washi-tape' ? (
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 -rotate-2"
        />
      ) : null}
      {accent === 'pin' ? (
        <span
          aria-hidden="true"
          className="pin pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2"
        />
      ) : null}
      {children}
    </Component>
  );
}
