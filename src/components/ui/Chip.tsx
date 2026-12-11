import type { ReactNode } from 'react';

export type ChipVariant = 'default' | 'sage' | 'blush' | 'accent';

export interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
  handwritten?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ChipVariant, string> = {
  default:
    'bg-[var(--bg-chip)] text-[var(--text-primary)] border-[var(--border-chip)]',
  sage: 'bg-[var(--bg-chip-sage)] text-[var(--text-primary)] border-[var(--border-chip)]',
  blush:
    'bg-[var(--bg-chip-blush)] text-[var(--text-on-blush)] border-[var(--border-chip)]',
  accent:
    'bg-[var(--bg-accent)] text-[var(--text-on-accent)] border-transparent',
};

/** Pill chip primitive for tech tags, traits, and lightweight labels. */
export function Chip({
  children,
  variant = 'default',
  handwritten = false,
  className = '',
}: ChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold leading-tight transition-colors ${
        handwritten ? 'font-accent text-lg leading-none' : 'font-body'
      } ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
