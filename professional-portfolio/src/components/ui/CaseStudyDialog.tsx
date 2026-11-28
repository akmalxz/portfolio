import { useEffect, useId, useRef, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ExperienceEntry, ProjectEntry } from '../../data/portfolio';
import { EmphasisText } from './EmphasisText';
import { ProjectVisual } from './ProjectVisual';

export type CaseStudyEntry = ProjectEntry | ExperienceEntry;

export interface DialogOrigin {
  x: number;
  y: number;
}

export interface CaseStudyDialogProps {
  project: CaseStudyEntry | null;
  projectIndex: number;
  totalProjects: number;
  origin: DialogOrigin | null;
  prevProject: CaseStudyEntry | null;
  nextProject: CaseStudyEntry | null;
  onSelectProject: (project: CaseStudyEntry) => void;
  onClose: () => void;
}

/**
 * Spatial-origin native modal dialog with sticky topbar, position counter,
 * Prev/Next flow + arrow-key cycling, closedby="any" light-dismiss, and Safari fallback.
 */
export function CaseStudyDialog({
  project,
  projectIndex,
  totalProjects,
  origin,
  prevProject,
  nextProject,
  onSelectProject,
  onClose,
}: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      } else {
        dialog.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      onClose();
    };
    dialog.addEventListener('close', handleNativeClose);

    // Mandatory fallback for browsers without <dialog closedby> support (e.g., Safari)
    let handleBackdropClick: ((event: MouseEvent) => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      if (handleBackdropClick) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  // ArrowLeft / ArrowRight cycling when dialog is open
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'ArrowRight' && nextProject) {
        event.preventDefault();
        onSelectProject(nextProject);
      } else if (event.key === 'ArrowLeft' && prevProject) {
        event.preventDefault();
        onSelectProject(prevProject);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextProject, onSelectProject, prevProject, project]);

  const originStyle = origin
    ? ({
        '--origin-x': `${origin.x}px`,
        '--origin-y': `${origin.y}px`,
      } as CSSProperties)
    : undefined;

  const counterLabel =
    projectIndex >= 0
      ? `${String(projectIndex + 1).padStart(2, '0')} / ${String(totalProjects).padStart(2, '0')}`
      : '';

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      style={originStyle}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="case-dialog-topbar">
            <span className="case-dialog-date">
              {counterLabel} · {project.callNumber} · {project.period}
            </span>

            <div className="case-dialog-topbar-actions">
              {project.liveUrl && (
                <a
                  className="case-live-btn"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Live App</span>
                  <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="case-dialog-close"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="case-dialog-inner">
            <header>
              <h3 id={titleId} className="case-dialog-title">
                {project.title}
              </h3>
              <p className="case-dialog-subtitle">{project.subtitle}</p>
            </header>

            <dl className="case-meta-grid">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>

            <p className="case-dialog-summary">
              <EmphasisText text={project.summary} />
            </p>

            <figure className="case-figure">
              <figcaption className="case-figure-caption">
                FIG 01 · ARCHITECTURE &amp; PIPELINE
              </figcaption>
              <ProjectVisual projectId={project.id} />
              <ol className="dialog-pipeline">
                {project.pipeline.map((node, index) => (
                  <li className="dialog-pipeline-step" key={node.stage}>
                    <span className="dialog-pipeline-name">
                      {index + 1}. {node.stage}
                    </span>
                    <span className="dialog-pipeline-detail">{node.detail}</span>
                  </li>
                ))}
              </ol>
            </figure>

            <div className="dialog-tradeoffs">
              <div className="dialog-tradeoff-item">
                <span className="dialog-section-label" style={{ marginBottom: 0 }}>
                  Bottleneck
                </span>
                <p>
                  <EmphasisText text={project.tradeoff.bottleneck} />
                </p>
              </div>
              <div className="dialog-tradeoff-item">
                <span className="dialog-section-label" style={{ marginBottom: 0 }}>
                  Architectural Decision
                </span>
                <p>
                  <EmphasisText text={project.tradeoff.decision} />
                </p>
              </div>
            </div>

            <div>
              <span className="dialog-section-label" style={{ marginBottom: 0 }}>
                Key Highlights
              </span>
              <ul className="highlights-list">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <EmphasisText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <p className="dialog-tags">Stack: {project.tags.join(' · ')}</p>

            {(prevProject || nextProject) && (
              <nav className="case-nav-footer" aria-label="Case study pagination">
                {prevProject && (
                  <button
                    type="button"
                    className="case-next-btn is-prev"
                    onClick={() => onSelectProject(prevProject)}
                  >
                    <ArrowLeft
                      className="case-prev-arrow"
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="case-next-kicker">Previous</span>
                      <span className="case-next-title">{prevProject.title}</span>
                    </div>
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    className="case-next-btn"
                    onClick={() => onSelectProject(nextProject)}
                  >
                    <div>
                      <span className="case-next-kicker">Next project</span>
                      <span className="case-next-title">{nextProject.title}</span>
                    </div>
                    <ArrowRight
                      className="case-next-arrow"
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </nav>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
