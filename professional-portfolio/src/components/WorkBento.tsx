import { useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectEntry } from '../data/portfolio';
import { AnimatedFilterBar, type FilterOption } from './ui/AnimatedFilterBar';
import type { DialogOrigin } from './ui/CaseStudyDialog';
import { ProjectVisual } from './ui/ProjectVisual';

type FilterId = 'all' | 'data' | 'ai' | 'geo' | 'realtime';

const FILTERS: readonly FilterOption<FilterId>[] = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data' },
  { id: 'ai', label: 'AI & RAG' },
  { id: 'geo', label: 'Geospatial' },
  { id: 'realtime', label: 'Real-Time' },
];

const PROJECT_FILTER_MAP: Record<string, FilterId[]> = {
  'proj-demographics': ['data', 'geo'],
  'proj-plan-ai': ['ai', 'geo'],
  'proj-rag-chatbot': ['ai', 'data'],
  'proj-banci-ekonomi': ['data'],
  'proj-datathon-judging': ['realtime'],
  'proj-subnasional-radar': ['data', 'geo'],
};

const ALL_SPANS = [
  'span-12',
  'span-7',
  'span-5',
  'span-5',
  'span-7',
  'span-12',
] as const;

function getTileSpan(index: number, count: number): string {
  if (count === 6) return ALL_SPANS[index] ?? 'span-6';
  if (count === 5) return ['span-12', 'span-7', 'span-5', 'span-5', 'span-7'][index] ?? 'span-6';
  if (count === 4) return ['span-7', 'span-5', 'span-5', 'span-7'][index] ?? 'span-6';
  if (count === 3) return ['span-12', 'span-7', 'span-5'][index] ?? 'span-6';
  if (count === 2) return ['span-7', 'span-5'][index] ?? 'span-6';
  return 'span-12';
}

export interface WorkBentoProps {
  onInspectProject: (project: ProjectEntry, origin: DialogOrigin) => void;
}

export function WorkBento({ onInspectProject }: WorkBentoProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleProjects = PROJECTS.filter(
    (project) => activeFilter === 'all' || (PROJECT_FILTER_MAP[project.id]?.includes(activeFilter) ?? false)
  );

  const handleTileClick = (project: ProjectEntry, event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const clamp = (val: number, max: number) => Math.max(-max, Math.min(max, Math.round(val)));

    onInspectProject(project, {
      x: clamp(dx * 0.08, 28),
      y: clamp(dy * 0.08, 28),
    });
  };

  return (
    <section id="work" className="bento-chapter bento-section-anchor" aria-labelledby="work-heading">
      <div className="chapter-header-bar">
        <h2 id="work-heading" className="section-heading">
          01 · Selected Work
        </h2>

        <AnimatedFilterBar
          options={FILTERS}
          activeId={activeFilter}
          onChange={setActiveFilter}
          layoutGroupId="bento-work-filter"
          ariaLabel="Filter selected work"
        />
      </div>

      <div className="work-bento-grid" data-count={visibleProjects.length}>
        {visibleProjects.map((project, index) => {
          const spanClass = getTileSpan(index, visibleProjects.length);
          const isSplit = spanClass === 'span-12';
          const isHero = isSplit && index === 0;
          const leadMetric = project.metrics[0];

          return (
            <div
              key={project.id}
              className={`work-card-slot ${spanClass}${isSplit ? ' work-card-full' : ''}${isHero ? ' work-card-flagship' : ''}`}
            >
              <article
                className={`bento-tile bento-tile-interactive work-card${isSplit ? ' is-split' : ''}${isHero ? ' is-hero' : ''}`}
              >
                <button
                  type="button"
                  className="work-card-trigger"
                  onClick={(event) => handleTileClick(project, event)}
                >
                  <div className="work-card-copy">
                    <div className="project-tile-top">
                      <span className="project-period">{project.period}</span>
                      <span className="tile-cta">
                        <span>Case study</span>
                        <ArrowRight
                          className="tile-cta-arrow"
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>

                    {isHero && project.metrics.length > 0 && (
                      <div className="hero-kpi-strip" aria-label="Key project outcomes">
                        {project.metrics.slice(0, 3).map((metric) => (
                          <div className="hero-kpi-item" key={metric.label}>
                            <strong>{metric.value}</strong>
                            <span>{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="work-card-visual">
                    <ProjectVisual projectId={project.id} compact={!isHero} expanded={isSplit} />
                  </div>
                </button>

                <div className="project-metrics-row">
                  {!isHero && leadMetric && (
                    <span className="metric-chip is-primary">
                      <strong>{leadMetric.value}</strong>
                      <span>{leadMetric.label}</span>
                    </span>
                  )}
                  {project.tags.slice(0, isSplit ? 4 : 3).map((tag) => (
                    <span className="stack-tag-pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                  {project.liveUrl && (
                    <a
                      className="tile-live-pill"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Live app</span>
                      <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
