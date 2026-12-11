import { SECTIONS } from '../../data/content';
import type { SectionId } from '../../data/types';
import { useAudio } from '../../hooks';
import { MobileTabIcon } from './MobileObjectArt';

export interface BottomNavProps {
  activeSection: SectionId | null;
  onSelect: (sectionId: SectionId, triggerEl?: HTMLElement | null) => void;
}

/**
 * Sticky mobile bottom navigation bar with 6 icon tabs (>=48px touch targets)
 * for quick section switching without horizontal overflow at >=360px.
 */
export function BottomNav({ activeSection, onSelect }: BottomNavProps) {
  const { triggerClickSfx } = useAudio();

  return (
    <nav
      aria-label="Quick section navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-paper)] bg-[var(--bg-surface)]/95 backdrop-blur-sm"
    >
      <ul className="m-0 grid list-none grid-cols-6 gap-0.5 px-1 py-1">
        {SECTIONS.map((section) => {
          const isCurrent = activeSection === section.id;

          return (
            <li key={section.id} className="min-w-0">
              <button
                type="button"
                onClick={(event) => {
                  triggerClickSfx();
                  onSelect(section.id, event.currentTarget);
                }}
                aria-label={section.label}
                aria-current={isCurrent ? 'page' : undefined}
                className={`focus-ring flex min-h-[50px] w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[10px] px-0.5 py-1 transition-colors ${
                  isCurrent
                    ? 'bg-[var(--bg-accent)] text-[var(--text-on-accent)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-chip)]'
                }`}
              >
                <MobileTabIcon sectionId={section.id} />
                <span className="w-full truncate text-center text-[10px] leading-tight font-bold">
                  {section.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
