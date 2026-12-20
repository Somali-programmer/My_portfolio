'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, FolderGit2, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/portfolio';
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

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)] ${className}`}
      >
        <FolderGit2 className="h-8 w-8 text-[var(--color-primary)]" aria-hidden="true" />
        <span className="text-xs font-medium">{project.title}</span>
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

export function ProjectsSection() {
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
      className="scroll-mt-20 py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-0.5 w-8 rounded-full bg-[var(--color-primary)]"
                aria-hidden="true"
              />
              <h2
                id="projects-heading"
                className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl"
              >
                Featured Projects
              </h2>
            </div>
            <p className="mt-2 max-w-[60ch] text-sm text-[var(--color-text-secondary)]">
              Selected web platforms and corporate site concepts spanning media, industry, and community impact.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-transition inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            View GitHub Profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="theme-transition group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <button
                type="button"
                onClick={(event) => handleOpen(project, event.currentTarget)}
                aria-haspopup="dialog"
                className="flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-offset-[-2px]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)]">
                  <ProjectThumbnail
                    project={project}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[var(--color-text-muted)]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="theme-transition flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-primary)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {project.summary}
                  </p>

                  <p className="mt-4 border-t border-[var(--color-border)] pt-3.5 text-xs font-medium text-[var(--color-text-muted)]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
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

            <div className="p-6 sm:p-7">
              <p className="text-xs font-medium text-[var(--color-primary)]">
                {selectedProject.category} · {selectedProject.role}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 text-2xl font-bold tracking-tight text-[var(--color-text)]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[var(--color-text-muted)]">
                {selectedProject.subtitle}
              </p>

              <p
                id="project-modal-description"
                className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]"
              >
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="text-sm font-semibold text-[var(--color-text)]">
                  Key Focus Areas
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 border-t border-[var(--color-border)] pt-4 text-xs font-medium text-[var(--color-text-muted)]">
                Stack: {selectedProject.technologies.join(' · ')}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {selectedProject.repositoryUrl && (
                  <a
                    href={selectedProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-transition inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Visit GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleClose}
                  className="theme-transition inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] px-5 py-2 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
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
