import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface TagProps {
  children: ReactNode;
  handwritten?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  className?: string;
  ariaLabel?: string;
}

/** Wooden hotspot label tag with tactile grain and brass-like eyelet dot. */
export function Tag({
  children,
  handwritten = true,
  onClick,
  className = '',
  ariaLabel,
}: TagProps) {
  const baseClasses = `wood inline-flex items-center gap-2 rounded-[10px] px-3.5 py-1.5 text-base leading-snug tracking-wide transition-transform duration-150 ${
    handwritten ? 'font-accent text-xl leading-none' : 'font-body font-semibold'
  } ${className}`.trim();

  const content = (
    <>
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[var(--text-on-wood)] opacity-75 shadow-inner"
      />
      <span>{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${baseClasses} focus-ring cursor-pointer hover:-translate-y-0.5 active:translate-y-0`}
      >
        {content}
      </button>
    );
  }

  return <span className={baseClasses}>{content}</span>;
}
