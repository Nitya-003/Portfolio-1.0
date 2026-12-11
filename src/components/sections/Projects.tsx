import { useCallback, useMemo, useRef, useState } from 'react';
import { PROJECTS } from '../../data/content';
import type { Project } from '../../data/types';
import { getFolderTone } from './projects/projectHelpers';
import { ProjectDetail } from './projects/ProjectDetail';
import { ProjectFolderCard } from './projects/ProjectFolderCard';

interface TechFilter {
  id: string;
  label: string;
  match: (project: Project) => boolean;
}

const TECH_FILTERS: TechFilter[] = [
  {
    id: 'all',
    label: 'All',
    match: () => true,
  },
  {
    id: 'react',
    label: 'React',
    match: (p) =>
      p.tech.some((t) => /react|next\.js/i.test(t)),
  },
  {
    id: 'python',
    label: 'Python',
    match: (p) =>
      p.tech.some((t) => /python|fastapi|flask/i.test(t)),
  },
  {
    id: 'ai-ml',
    label: 'AI/ML',
    match: (p) =>
      p.tech.some((t) =>
        /openai|gemini|claude|networkx|scikit-learn|numpy|pandas|scipy/i.test(t),
      ),
  },
  {
    id: 'blockchain',
    label: 'Blockchain',
    match: (p) =>
      p.tech.some((t) =>
        /solidity|hardhat|openzeppelin|ethers/i.test(t),
      ),
  },
  {
    id: 'node',
    label: 'Node.js',
    match: (p) =>
      p.tech.some((t) => /node\.js|express/i.test(t)),
  },
];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const rootRef = useRef<HTMLElement>(null);
  const savedScrollTopRef = useRef(0);
  const lastOpenedIdRef = useRef<string | null>(null);

  const sortedProjects = useMemo(
    () => [...PROJECTS].sort((a, b) => Number(b.featured) - Number(a.featured)),
    [],
  );

  const filteredProjects = useMemo(() => {
    const active =
      TECH_FILTERS.find((f) => f.id === selectedFilter) ?? TECH_FILTERS[0];
    return sortedProjects.filter(active.match);
  }, [selectedFilter, sortedProjects]);

  const activeProjectIndex = useMemo(
    () =>
      selectedProjectId
        ? filteredProjects.findIndex((p) => p.id === selectedProjectId)
        : -1,
    [filteredProjects, selectedProjectId],
  );

  const activeProject =
    activeProjectIndex >= 0 ? filteredProjects[activeProjectIndex] : null;

  const getScrollContainer = useCallback((): HTMLElement | null => {
    return rootRef.current?.closest('[data-panel-scroll]') ?? null;
  }, []);

  const handleOpenProject = useCallback(
    (projectId: string) => {
      const scroller = getScrollContainer();
      if (scroller) {
        savedScrollTopRef.current = scroller.scrollTop;
        scroller.scrollTop = 0;
      }
      lastOpenedIdRef.current = projectId;
      setSelectedProjectId(projectId);
    },
    [getScrollContainer],
  );

  const handleBackToGrid = useCallback(() => {
    const restoreId = lastOpenedIdRef.current;
    const targetScroll = savedScrollTopRef.current;
    setSelectedProjectId(null);

    window.requestAnimationFrame(() => {
      const scroller = getScrollContainer();
      if (scroller) {
        scroller.scrollTop = targetScroll;
      }
      if (restoreId) {
        const folderBtn = rootRef.current?.querySelector<HTMLElement>(
          `[data-project-folder="${restoreId}"]`,
        );
        folderBtn?.focus({ preventScroll: true });
      }
    });
  }, [getScrollContainer]);

  const handlePrevProject = useCallback(() => {
    if (filteredProjects.length <= 1 || activeProjectIndex < 0) return;
    const prevIdx =
      (activeProjectIndex - 1 + filteredProjects.length) %
      filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  }, [activeProjectIndex, filteredProjects]);

  const handleNextProject = useCallback(() => {
    if (filteredProjects.length <= 1 || activeProjectIndex < 0) return;
    const nextIdx = (activeProjectIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  }, [activeProjectIndex, filteredProjects]);

  return (
    <section
      ref={rootRef}
      aria-label="Projects"
      className="space-y-6"
    >
      {activeProject ? (
        <ProjectDetail
          project={activeProject}
          currentIndex={activeProjectIndex}
          totalCount={filteredProjects.length}
          onBack={handleBackToGrid}
          onPrevProject={handlePrevProject}
          onNextProject={handleNextProject}
        />
      ) : (
        <>
          {/* Desk drawer header + Tech Filter Chips */}
          <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter projects by technology"
              className="flex flex-wrap items-center gap-2"
            >
              {TECH_FILTERS.map((filter) => {
                const isSelected = selectedFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`focus-ring cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'border-transparent bg-[var(--bg-accent)] text-[var(--text-on-accent)] shadow-sm'
                        : 'border-[var(--border-chip)] bg-[var(--bg-chip)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <p className="font-accent text-xl text-[var(--text-secondary)]">
              {filteredProjects.length} of {sortedProjects.length} folders
            </p>
          </div>

          {/* Illustrated desk-drawer filing tray */}
          <div className="rounded-[18px] border border-[var(--border-paper)] bg-[var(--bg-surface-alt)] p-4 shadow-[inset_0_2px_10px_rgba(74,63,54,0.08)] sm:p-6">
            {filteredProjects.length === 0 ? (
              <p className="py-10 text-center text-base text-[var(--text-secondary)]">
                No project folders match that filter yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  <ProjectFolderCard
                    key={project.id}
                    project={project}
                    tone={getFolderTone(index)}
                    onOpen={handleOpenProject}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
