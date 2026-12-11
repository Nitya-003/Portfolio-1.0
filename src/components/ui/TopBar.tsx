import { useEffect, useRef, useState } from 'react';
import { SECTIONS } from '../../data/content';
import type { SectionId, ThemeMode } from '../../data/types';
import { Button } from './Button';
import { MusicPlayer } from './MusicPlayer';
import { ThemeToggle } from './ThemeToggle';

export interface TopBarProps {
  activeSection: SectionId | null;
  onSelectSection: (sectionId: SectionId, triggerEl?: HTMLElement | null) => void;
  onGoHome: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  animationsPaused: boolean;
  prefersReducedMotion: boolean;
  onTogglePause: () => void;
}

/**
 * Always-visible top bar with Skip-to-content link, site title, plain-list
 * Menu navigation for all 6 sections, animation pause control, music, and theme toggle.
 */
export function TopBar({
  activeSection,
  onSelectSection,
  onGoHome,
  theme,
  onToggleTheme,
  animationsPaused,
  prefersReducedMotion,
  onTogglePause,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-soft)] focus:border focus:border-[var(--border-paper)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:text-base focus:font-bold focus:text-[var(--text-primary)] focus:shadow-[var(--shadow-paper)]"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-30 border-b border-[var(--border-paper)] bg-[var(--bg-surface)]/92 backdrop-blur-md transition-colors duration-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6">
          {/* Left: Site Title + Plain-List Menu */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onGoHome();
              }}
              className="focus-ring cursor-pointer truncate rounded-[var(--radius-soft)] px-1.5 py-1 text-left font-heading text-[15px] font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--text-accent-aa)] sm:px-2 sm:text-xl"
            >
              The Little World of Nitya
            </button>

            <div ref={menuContainerRef} className="relative shrink-0">
              <Button
                ref={menuButtonRef}
                variant="secondary"
                size="sm"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="room-section-menu"
                aria-haspopup="true"
                aria-label="Open section menu"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                <span className="hidden sm:inline">Menu</span>
              </Button>

              {menuOpen ? (
                <nav
                  id="room-section-menu"
                  aria-label="All portfolio sections"
                  className="paper absolute top-full right-0 z-40 mt-2 w-56 max-w-[calc(100vw-1.5rem)] p-2 sm:right-auto sm:left-0"
                >
                  <ul className="m-0 list-none space-y-1 p-0">
                    {SECTIONS.map((section) => {
                      const isCurrent = activeSection === section.id;
                      return (
                        <li key={section.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuOpen(false);
                              onSelectSection(section.id);
                            }}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`focus-ring flex w-full cursor-pointer items-center justify-between rounded-[10px] px-3 py-2 text-left text-base font-semibold transition-colors ${
                              isCurrent
                                ? 'bg-[var(--bg-accent)] text-[var(--text-on-accent)]'
                                : 'text-[var(--text-primary)] hover:bg-[var(--bg-chip)]'
                            }`}
                          >
                            <span>{section.label}</span>
                            {isCurrent ? (
                              <span className="font-accent text-lg leading-none">
                                open
                              </span>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              ) : null}
            </div>
          </div>

          {/* Right: Pause Animations, Music & Theme Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={onTogglePause}
              disabled={prefersReducedMotion}
              aria-pressed={animationsPaused}
              aria-label={
                prefersReducedMotion
                  ? 'Animations paused by system reduced-motion setting'
                  : animationsPaused
                    ? 'Resume animations'
                    : 'Pause animations'
              }
              className="hidden md:inline-flex"
            >
              <span aria-hidden="true">{animationsPaused ? '▶' : '⏸'}</span>
              <span className="hidden md:inline">
                {prefersReducedMotion
                  ? 'Reduced motion'
                  : animationsPaused
                    ? 'Resume animations'
                    : 'Pause animations'}
              </span>
            </Button>
            <MusicPlayer />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>
    </>
  );
}
