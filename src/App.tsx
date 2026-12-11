import { Suspense, lazy, useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BottomNav, BottomSheet, MobileHome } from './components/mobile';
import { Room } from './components/scene';
import { SECTION_COMPONENTS } from './components/sections';
import { SectionPanel, TopBar } from './components/ui';
import { SECTIONS } from './data/content';
import type { SectionId } from './data/types';
import {
  useAudio,
  useMediaQuery,
  useReducedMotion,
  useSection,
  useTheme,
} from './hooks';

const DesignPreview = lazy(() => import('./pages/DesignPreview'));

function isDesignPreviewRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/design' ||
    window.location.hash === '#/design'
  );
}

export function App() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const { activeSection, openSection, closeSection } = useSection();
  const { theme, toggleTheme } = useTheme();
  const { triggerPageTurnSfx } = useAudio();
  const prefersReducedMotion = useReducedMotion();
  const [manualPaused, setManualPaused] = useState(false);

  const handleOpenSection = useCallback(
    (sectionId: SectionId, triggerEl?: HTMLElement | null) => {
      triggerPageTurnSfx();
      openSection(sectionId, triggerEl);
    },
    [openSection, triggerPageTurnSfx],
  );

  const handleCloseSection = useCallback(() => {
    triggerPageTurnSfx();
    closeSection();
  }, [closeSection, triggerPageTurnSfx]);

  if (isDesignPreviewRoute()) {
    return (
      <Suspense fallback={null}>
        <DesignPreview />
      </Suspense>
    );
  }

  const ActiveSectionComponent = activeSection
    ? SECTION_COMPONENTS[activeSection]
    : null;
  const activeSectionMeta = activeSection
    ? SECTIONS.find((s) => s.id === activeSection)
    : null;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Screen-reader live announcement when opening or closing sections */}
      <div role="status" aria-live="polite" className="sr-only">
        {activeSectionMeta
          ? `Opened ${activeSectionMeta.label} section`
          : ''}
      </div>

      <TopBar
        activeSection={activeSection}
        onSelectSection={handleOpenSection}
        onGoHome={handleCloseSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        animationsPaused={prefersReducedMotion || manualPaused}
        prefersReducedMotion={prefersReducedMotion}
        onTogglePause={() => setManualPaused((prev) => !prev)}
      />

      {isMobile ? (
        <>
          <main className="relative min-h-screen">
            <MobileHome
              onSelect={handleOpenSection}
              theme={theme}
              manualPaused={manualPaused}
            />

            <AnimatePresence mode="wait">
              {ActiveSectionComponent && activeSectionMeta ? (
                <BottomSheet
                  key={activeSectionMeta.id}
                  title={activeSectionMeta.label}
                  onClose={handleCloseSection}
                  reducedMotion={prefersReducedMotion}
                >
                  <Suspense
                    fallback={
                      <p className="text-base text-[var(--text-secondary)]">
                        Opening {activeSectionMeta.label}…
                      </p>
                    }
                  >
                    <ActiveSectionComponent />
                  </Suspense>
                </BottomSheet>
              ) : null}
            </AnimatePresence>
          </main>

          <BottomNav
            activeSection={activeSection}
            onSelect={handleOpenSection}
          />
        </>
      ) : (
        <main className="relative min-h-screen">
          <h1 className="sr-only">Nitya Gosain — The Little World of Nitya</h1>
          <Room
            activeSection={activeSection}
            onSelect={handleOpenSection}
            theme={theme}
            manualPaused={manualPaused}
          />

          <AnimatePresence mode="wait">
            {ActiveSectionComponent && activeSectionMeta ? (
              <SectionPanel
                key={activeSectionMeta.id}
                title={activeSectionMeta.label}
                onClose={handleCloseSection}
                reducedMotion={prefersReducedMotion}
              >
                <Suspense
                  fallback={
                    <p className="text-base text-[var(--text-secondary)]">
                      Opening {activeSectionMeta.label}…
                    </p>
                  }
                >
                  <ActiveSectionComponent />
                </Suspense>
              </SectionPanel>
            ) : null}
          </AnimatePresence>
        </main>
      )}
    </div>
  );
}

export default App;
