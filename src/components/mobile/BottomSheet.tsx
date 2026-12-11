import { useEffect, useId, useRef, type ReactNode } from 'react';
import { motion, useDragControls } from 'framer-motion';

export interface BottomSheetProps {
  title: string;
  onClose: () => void;
  reducedMotion?: boolean;
  children?: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen mobile bottom sheet sliding up above the sticky BottomNav with a
 * drag handle, wooden header, close button (>=48px), focus trap, Esc, and scroll lock.
 */
export function BottomSheet({
  title,
  onClose,
  reducedMotion = false,
  children,
}: BottomSheetProps) {
  const titleId = useId();
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dragControls = useDragControls();

  // Lock background scroll while sheet is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Focus trap + Escape to close
  useEffect(() => {
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !sheetRef.current) {
        return;
      }

      const focusables = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) {
        event.preventDefault();
        sheetRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (!sheetRef.current.contains(current)) {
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

  const sheetMotion = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16 },
      }
    : {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div className="fixed inset-x-0 top-12 bottom-[62px] z-40 flex flex-col">
      {/* Dimmed backdrop behind sheet */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-x-0 top-12 bottom-[62px] bg-[#1B2138]/38"
      />

      <motion.div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        drag={reducedMotion ? false : 'y'}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.45 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 95 || info.velocity.y > 450) {
            onClose();
          }
        }}
        {...sheetMotion}
        className="paper relative z-10 flex h-full w-full flex-col overflow-hidden rounded-t-[22px] rounded-b-none border-b-0 focus:outline-none"
      >
        {/* Drag handle + wooden header */}
        <header
          onPointerDown={(e) => {
            if (!reducedMotion) {
              dragControls.start(e);
            }
          }}
          className="wood shrink-0 touch-none border-b border-[var(--border-paper)] px-4 pt-2 pb-2.5"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/45"
          />

          <div className="flex items-center justify-between gap-3">
            <h2
              id={titleId}
              className="font-heading text-xl font-bold text-[var(--text-on-wood)]"
            >
              {title}
            </h2>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${title} section`}
              className="focus-ring inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/15 text-[var(--text-on-wood)] transition-colors hover:bg-black/25"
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
          </div>
        </header>

        {/* Scrollable sheet body */}
        <div
          data-panel-scroll="true"
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
