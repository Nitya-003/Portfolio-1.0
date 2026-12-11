import { useEffect, useId, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface SectionPanelProps {
  title: string;
  onClose: () => void;
  reducedMotion?: boolean;
  children?: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible parchment modal panel with a wooden header, focus trap, Esc-to-close,
 * page scroll lock, internal scrolling, and Framer Motion unfold transition.
 */
export function SectionPanel({
  title,
  onClose,
  reducedMotion = false,
  children,
}: SectionPanelProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock background page scroll while dialog is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Move focus into the panel on mount and handle Esc + Tab focus trap
  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (!panelRef.current.contains(current)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const panelMotionProps = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.18 },
      }
    : {
        initial: { opacity: 0, y: 26, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 18, scale: 0.97 },
        transition: {
          duration: 0.34,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 pt-20 sm:p-6 sm:pt-20">
      {/* Backdrop */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.16 : 0.28 }}
        className="fixed inset-0 bg-[#1B2138]/42 backdrop-blur-[2px]"
      />

      {/* Parchment dialog panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        {...panelMotionProps}
        className="paper relative z-10 flex max-h-[82vh] w-full max-w-4xl flex-col overflow-hidden focus:outline-none"
      >
        {/* Wooden header */}
        <header className="wood flex shrink-0 items-center justify-between gap-4 border-b border-[var(--border-paper)] px-5 py-3.5 sm:px-7">
          <h2
            id={titleId}
            className="font-heading text-xl font-bold text-[var(--text-on-wood)] sm:text-2xl"
          >
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title} section`}
            className="focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/15 text-[var(--text-on-wood)] transition-colors hover:bg-black/25"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        {/* Scrollable section body */}
        <div data-panel-scroll="true" className="flex-1 overflow-y-auto p-6 sm:p-8">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
