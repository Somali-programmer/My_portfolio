'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, ExternalLink, FolderGit2, Globe, LayoutGrid, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';
import { AccessibleDialog } from '../ui/AccessibleDialog';

function ProjectThumbnail({
  project,
  sizes,
  className = 'h-full w-full',
}: {
  project: ProjectItem;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.coverImage) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)] ${className}`}
      >
        <FolderGit2 className="h-6 w-6 text-[var(--color-primary)] sm:h-8 sm:w-8" aria-hidden="true" />
        <span className="px-2 text-center text-[10px] font-medium sm:text-xs">{project.title}</span>
      </div>
    );
  }

  return (
    <Image
      src={project.coverImage}
      alt={project.coverAlt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${className}`}
    />
  );
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUrl: string;
}

export function ProjectsSection({ projects, githubUrl }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleOpen = (project: ProjectItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedProject(project);
  };

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 py-6 sm:py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:items-end sm:gap-4">
          <div>
            <div className="flex items-center gap-2 sm:gap-3">
              <LayoutGrid
                className="h-4 w-4 text-[var(--color-primary)] lg:hidden"
                aria-hidden="true"
              />
              <span
                className="hidden h-0.5 w-8 rounded-full bg-[var(--color-primary)] lg:block"
                aria-hidden="true"
              />
              <h2
                id="projects-heading"
                className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
              >
                Featured Projects
              </h2>
            </div>
            <p className="mt-1.5 hidden max-w-[60ch] text-sm text-[var(--color-text-secondary)] sm:block">
              Selected web platforms and corporate site concepts spanning media, industry, and community impact.
            </p>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-transition inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline sm:min-h-[44px] sm:gap-1.5 sm:text-sm"
          >
            View All
            <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Horizontal compact cards on mobile matching reference, vertical 3-col grid on md+/lg */}
        {projects.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:mt-7 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="theme-transition group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <button
                type="button"
                onClick={(event) => handleOpen(project, event.currentTarget)}
                aria-haspopup="dialog"
                className="flex flex-1 cursor-pointer flex-row items-stretch text-left focus-visible:outline-offset-[-2px] md:flex-col"
              >
                <div className="relative min-h-[86px] w-[120px] shrink-0 overflow-hidden border-r border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:w-[144px] md:aspect-[16/9] md:min-h-0 md:w-full md:border-r-0 md:border-b">
                  <ProjectThumbnail
                    project={project}
                    sizes="(max-width: 768px) 144px, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="relative flex min-w-0 flex-1 flex-col justify-center p-3 pr-9 sm:p-4 sm:pr-10 md:p-5 md:pr-11">
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[var(--color-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:top-3 sm:right-3 sm:h-7 sm:w-7 md:top-3.5 md:right-3.5"
                  >
                    <ExternalLink className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                  </span>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] md:text-lg">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] font-medium text-[var(--color-text-muted)] md:text-xs">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="mt-3 hidden flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)] md:block">
                    {project.summary}
                  </p>

                  <p className="mt-1.5 truncate text-[10px] font-medium text-[var(--color-text-muted)] md:mt-4 md:border-t md:border-[var(--color-border)] md:pt-3.5 md:text-xs">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10 text-center text-xs text-[var(--color-text-muted)] sm:mt-7 sm:text-sm">
            No projects published yet.
          </p>
        )}
      </div>

      {/* Project Case Study Modal */}
      <AccessibleDialog
        open={Boolean(selectedProject)}
        onClose={handleClose}
        labelledBy="project-modal-title"
        describedBy="project-modal-description"
        triggerRef={triggerRef}
        panelClassName="theme-transition relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-2xl focus:outline-none"
      >
        {selectedProject && (
          <>
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)]">
              <ProjectThumbnail
                project={selectedProject}
                sizes="(max-width: 768px) 100vw, 672px"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close project details"
                className="theme-transition absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black/85"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <p className="text-[11px] font-medium text-[var(--color-primary)] sm:text-xs">
                {selectedProject.category} · {selectedProject.role}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 text-xl font-bold tracking-tight text-[var(--color-text)] sm:text-2xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[var(--color-text-muted)] sm:text-sm">
                {selectedProject.subtitle}
              </p>

              <p
                id="project-modal-description"
                className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-4 sm:text-sm"
              >
                {selectedProject.description}
              </p>

              <div className="mt-4 sm:mt-5">
                <h4 className="text-xs font-semibold text-[var(--color-text)] sm:text-sm">
                  Key Focus Areas
                </h4>
                <ul className="mt-2 space-y-1.5 sm:mt-2.5 sm:space-y-2">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)] sm:gap-2.5 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 border-t border-[var(--color-border)] pt-3.5 text-[11px] font-medium text-[var(--color-text-muted)] sm:mt-5 sm:pt-4 sm:text-xs">
                Stack: {selectedProject.technologies.join(' · ')}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-transition inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:min-h-[44px] sm:text-sm"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {selectedProject.repositoryUrl && (
                  <a
                    href={selectedProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-transition inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-5 py-2 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] sm:min-h-[44px] sm:text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View Source
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  className="theme-transition inline-flex min-h-[42px] cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] px-5 py-2 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] sm:min-h-[44px] sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </AccessibleDialog>
    </section>
  );
}
