import React, { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import { UI_COPY, type ProjectItem } from '../data/portfolioData';
import {
  BOOKLY_ADMIN_SHOTS,
  BOOKLY_MOBILE_SHOTS,
  ROAMLY_AI_SHOTS,
  ROAMLY_MAP_SHOTS,
  type ShowcaseShot,
} from '../data/screenshots';
import { useApp } from '../hooks/useAppContext';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLightbox: (images: ShowcaseShot[], startIndex: number) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenLightbox,
}) => {
  const { locale } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Safari fallback for light-dismiss when closedBy is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let startedOutside = false;
    const onDown = (e: PointerEvent) => {
      startedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (startedOutside && isOutside(e)) {
        dialog.close();
      }
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const galleryShots: ShowcaseShot[] =
    project?.id === 'bookly'
      ? [...BOOKLY_MOBILE_SHOTS.slice(0, 3), ...BOOKLY_ADMIN_SHOTS.slice(0, 3)]
      : project?.id === 'roamly'
        ? [...ROAMLY_AI_SHOTS.slice(0, 3), ...ROAMLY_MAP_SHOTS.slice(0, 3)]
        : [];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(920px,calc(100vw-2rem))] max-h-[88vh] overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-2xl"
    >
      {project && (
        <div className="flex max-h-[88vh] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <span>{project.period}</span>
                <span>·</span>
                <span>{project.role[locale]}</span>
                <span>·</span>
                <span>{project.team[locale]}</span>
              </div>
              <h1
                id={titleId}
                className="mt-1 text-[24px] font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                {project.name}
              </h1>
              <p className="mt-0.5 text-[14px] text-[var(--text-secondary)]">
                {project.tagline[locale]}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline inline-flex h-8 items-center gap-1 rounded-md px-3 text-[12.5px] font-medium"
                >
                  GitHub
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label={UI_COPY.projects.modal.close[locale]}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="modal-scroll overflow-y-auto px-6 py-6 sm:px-8">
            <p className="text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
              {project.summary[locale]}
            </p>

            {/* Architecture Layers */}
            <div className="mt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {UI_COPY.projects.modal.architectureTitle[locale]}
              </h2>
              <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)]">
                {project.architecture.map((layer) => (
                  <div
                    key={layer.name}
                    className="grid gap-2 p-4 sm:grid-cols-[200px_1fr] sm:gap-5"
                  >
                    <div>
                      <div className="font-mono text-[13px] font-semibold text-[var(--text-primary)]">
                        {layer.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {layer.tech}
                      </div>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                      {layer.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Challenges & Solutions */}
            <div className="mt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {UI_COPY.projects.modal.challengesTitle[locale]}
              </h2>
              <div className="mt-3 space-y-4">
                {project.challenges.map((c) => (
                  <div
                    key={c.title.en}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5"
                  >
                    <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
                      {c.title[locale]}
                    </h3>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                          {UI_COPY.projects.modal.problemLabel[locale]}
                        </span>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                          {c.problem[locale]}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-primary)]">
                          {UI_COPY.projects.modal.solutionLabel[locale]}
                        </span>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                          {c.solution[locale]}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Modules */}
            <div className="mt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {UI_COPY.projects.modal.modulesTitle[locale]}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.modules[locale].map((mod) => (
                  <span
                    key={mod}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12.5px] text-[var(--text-primary)]"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Visual Preview Strip */}
            {galleryShots.length > 0 && (
              <div className="mt-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {locale === 'vi' ? 'Giao diện thực tế' : 'Live Captures'}
                </h2>
                <div className="gallery-strip mt-3 flex gap-3 overflow-x-auto pb-2">
                  {galleryShots.map((shot, i) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => {
                        dialogRef.current?.close();
                        onOpenLightbox(galleryShots, i);
                      }}
                      className="shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-stage)]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className={
                          shot.aspect === 'phone'
                            ? 'h-36 w-auto object-cover'
                            : 'h-36 w-56 object-cover object-top'
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};
