import type { ThemeMode } from '../../data/types';
import { Button } from './Button';

export interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

/** Sun/Moon toggle button switching between Day and Night room themes. */
export function ThemeToggle({
  theme,
  onToggle,
  className = '',
}: ThemeToggleProps) {
  const isNight = theme === 'dark';

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={onToggle}
      aria-label={isNight ? 'Switch to Day theme' : 'Switch to Night theme'}
      aria-pressed={isNight}
      className={className}
    >
      {isNight ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="currentColor"
        >
          <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
        </svg>
      )}
      <span>{isNight ? 'Night' : 'Day'}</span>
    </Button>
  );
}
