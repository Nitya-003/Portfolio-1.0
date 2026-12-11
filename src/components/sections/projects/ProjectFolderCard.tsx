import type { Project } from '../../../data/types';
import { Chip } from '../../ui';
import {
  PressedFlowerRibbon,
  ProjectDoodle,
} from './ProjectArtwork';
import type { FolderTabTone } from './projectHelpers';

export interface ProjectFolderCardProps {
  project: Project;
  tone: FolderTabTone;
  onOpen: (projectId: string) => void;
}

const TAB_CLASSES: Record<FolderTabTone, string> = {
  sage: 'bg-[#A8B89A] text-[#4A3F36]',
  blush: 'bg-[#F4C9C4] text-[#4A3F36]',
  sky: 'bg-[#BFE3E8] text-[#4A3F36]',
  sun: 'bg-[#FFD58A] text-[#4A3F36]',
  wood: 'bg-[#7E5636] text-[#FFF6E5]',
};

/**
 * Hand-painted manila folder card with a colored tab, peeking paper sheet on
 * hover/focus, washi-tape label, project doodle, and pressed-flower ribbon.
 */
export function ProjectFolderCard({
  project,
  tone,
  onOpen,
}: ProjectFolderCardProps) {
  return (
    <button
      type="button"
      data-project-folder={project.id}
      onClick={() => onOpen(project.id)}
      aria-label={`Open project details: ${project.title}`}
      className="focus-ring group relative flex h-full w-full cursor-pointer flex-col pt-7 text-left"
    >
      {/* Colored folder tab */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-4 z-0 inline-flex max-w-[68%] items-center truncate rounded-t-[10px] border border-b-0 border-[var(--border-paper)] px-3.5 py-1 text-xs font-bold tracking-wide shadow-sm ${TAB_CLASSES[tone]}`}
      >
        {project.title}
      </span>

      {/* Back folder flap + peeking sheet */}
      <div className="relative flex flex-1 flex-col rounded-[16px] rounded-tl-[6px] border border-[var(--border-paper)] bg-[var(--bg-chip)] shadow-[var(--shadow-soft)]">
        {/* Peeking paper sheet inside the folder */}
        <div
          aria-hidden="true"
          className="mx-3 mt-1.5 h-4 rounded-t-[8px] border border-b-0 border-[var(--border-paper)] bg-[var(--bg-elevated)] transition-transform duration-200 ease-out group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5"
        />

        {/* Front manila pocket */}
        <div className="paper relative -mt-1 flex flex-1 flex-col justify-between gap-4 rounded-[14px] p-5 transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5">
          <div className="space-y-3">
            {/* Top row: washi-tape label + featured pressed-flower or doodle */}
            <div className="flex items-start justify-between gap-2">
              <div className="relative inline-flex items-center">
                <span
                  aria-hidden="true"
                  className="washi-tape -rotate-2"
                  style={{ width: '104px', height: '24px' }}
                />
                <span className="font-accent relative -ml-[96px] pr-2 text-lg leading-none font-bold text-[var(--text-primary)]">
                  {project.featured ? 'featured file' : 'project file'}
                </span>
              </div>

              {project.featured ? <PressedFlowerRibbon /> : null}
            </div>

            {/* Title + tiny doodle icon */}
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h3>
              <span className="shrink-0 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1.5">
                <ProjectDoodle projectId={project.id} />
              </span>
            </div>

            {/* Tagline */}
            <p className="text-base leading-snug text-[var(--text-secondary)]">
              {project.tagline}
            </p>
          </div>

          {/* Tech preview chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.slice(0, 3).map((item) => (
              <Chip key={item} variant="default">
                {item}
              </Chip>
            ))}
            {project.tech.length > 3 ? (
              <Chip variant="sage">+{project.tech.length - 3}</Chip>
            ) : null}
          </div>
        </div>
      </div>
    </button>
  );
}
