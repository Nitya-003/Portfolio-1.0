import { useEffect, useMemo, useState } from 'react';
import type { Project } from '../../../data/types';
import { Button, Chip } from '../../ui';
import {
  PressedFlowerRibbon,
  ProjectDoodle,
  ProjectPlaceholderSlide,
} from './ProjectArtwork';
import { buildPlaceholderSlides } from './projectHelpers';

export interface ProjectDetailProps {
  project: Project;
  currentIndex: number;
  totalCount: number;
  onBack: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
}

function resolveScreenshotPath(projectId: string, entry: string): string {
  if (
    entry.startsWith('/') ||
    entry.startsWith('http://') ||
    entry.startsWith('https://')
  ) {
    return entry;
  }
  return `/projects/${projectId}/${entry}`;
}

/**
 * Project detail view rendered inside SectionPanel:
 * left screenshot carousel (/public/projects/<id>/ or SVG placeholder slides),
 * right project details, features, tech Chips, and external GitHub/Live links.
 */
export function ProjectDetail({
  project,
  currentIndex,
  totalCount,
  onBack,
  onPrevProject,
  onNextProject,
}: ProjectDetailProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Reset carousel to first slide whenever switching projects
  useEffect(() => {
    setSlideIndex(0);
  }, [project.id]);

  // Left/Right arrow keys navigate between projects
  useEffect(() => {
    if (totalCount <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrevProject();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNextProject();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onNextProject, onPrevProject, totalCount]);

  const placeholderSlides = useMemo(
    () => buildPlaceholderSlides(project),
    [project],
  );

  const realScreenshots = project.screenshots.filter(
    (src) => !failedImages[src],
  );
  const hasRealScreenshots = realScreenshots.length > 0;
  const slideCount = hasRealScreenshots
    ? realScreenshots.length
    : placeholderSlides.length;

  const safeSlideIndex = slideIndex % slideCount;

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slideCount);
  };

  return (
    <article aria-label={`${project.title} details`} className="space-y-6">
      {/* Detail header navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>Back to folders</span>
        </Button>

        {totalCount > 1 ? (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrevProject}
              aria-label="Previous project"
            >
              <span aria-hidden="true">←</span>
              <span>Prev</span>
            </Button>
            <span className="font-accent text-lg text-[var(--text-secondary)]">
              {currentIndex + 1} / {totalCount}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onNextProject}
              aria-label="Next project"
            >
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        ) : null}
      </div>

      {/* Left: Screenshot carousel | Right: Project details */}
      <div className="grid gap-7 lg:grid-cols-[1.05fr_1fr]">
        {/* Screenshot Carousel */}
        <div className="space-y-3">
          <div className="paper overflow-hidden rounded-[16px] p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
              {hasRealScreenshots ? (
                <img
                  src={resolveScreenshotPath(
                    project.id,
                    realScreenshots[safeSlideIndex],
                  )}
                  alt={`${project.title} screenshot ${safeSlideIndex + 1} of ${slideCount}`}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [realScreenshots[safeSlideIndex]]: true,
                    }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectPlaceholderSlide
                  project={project}
                  slide={placeholderSlides[safeSlideIndex]}
                />
              )}
            </div>

            {/* Carousel controls */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handlePrevSlide}
                aria-label="Previous slide"
              >
                <span aria-hidden="true">‹</span>
              </Button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
                {Array.from({ length: slideCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safeSlideIndex === idx}
                    aria-label={`Slide ${idx + 1} of ${slideCount}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`focus-ring h-2.5 cursor-pointer rounded-full transition-all ${
                      safeSlideIndex === idx
                        ? 'w-6 bg-[var(--color-deep-sage)]'
                        : 'w-2.5 bg-[var(--border-paper)] hover:bg-[var(--color-sage)]'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleNextSlide}
                aria-label="Next slide"
              >
                <span aria-hidden="true">›</span>
              </Button>
            </div>
          </div>

          <p className="text-center text-sm text-[var(--text-secondary)]">
            {hasRealScreenshots
              ? `${project.title} — Screenshot ${safeSlideIndex + 1} of ${slideCount}`
              : placeholderSlides[safeSlideIndex].caption}
          </p>
        </div>

        {/* Right: Project Details */}
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1.5">
                <ProjectDoodle projectId={project.id} />
              </span>
              {project.featured ? <PressedFlowerRibbon /> : null}
            </div>

            <h3 className="font-heading text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="font-accent text-2xl leading-snug text-[var(--text-accent-aa)]">
              {project.tagline}
            </p>
          </div>

          <p className="text-base leading-relaxed text-[var(--text-primary)]">
            {project.description}
          </p>

          {/* Key features */}
          <div className="space-y-2">
            <h4 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              Key features
            </h4>
            <ul className="m-0 list-none space-y-1.5 p-0">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-base text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-deep-sage)]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack Chips */}
          <div className="space-y-2">
            <h4 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              Tech stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <Chip key={item} variant="default">
                  {item}
                </Chip>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-soft)] border border-[var(--border-subtle)] bg-[var(--bg-accent)] px-5 py-2.5 text-base font-semibold text-[var(--text-on-accent)] no-underline shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--bg-accent-hover)]"
            >
              <span>View on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>

            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-soft)] border border-[var(--border-paper)] bg-[var(--bg-surface)] px-5 py-2.5 text-base font-semibold text-[var(--text-primary)] no-underline shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <span>Live demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
