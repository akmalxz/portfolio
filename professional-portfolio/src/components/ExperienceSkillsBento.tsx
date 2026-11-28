import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE, PROFILE, type ExperienceEntry } from '../data/portfolio';
import type { DialogOrigin } from './ui/CaseStudyDialog';
import { EmphasisText } from './ui/EmphasisText';

export interface ExperienceSkillsBentoProps {
  onInspectExperience: (entry: ExperienceEntry, origin: DialogOrigin) => void;
}

export function ExperienceSkillsBento({ onInspectExperience }: ExperienceSkillsBentoProps) {
  const handleInspectClick = (entry: ExperienceEntry, event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const clamp = (val: number, max: number) => Math.max(-max, Math.min(max, Math.round(val)));

    onInspectExperience(entry, {
      x: clamp(dx * 0.08, 28),
      y: clamp(dy * 0.08, 28),
    });
  };

  return (
    <section
      id="experience"
      className="bento-chapter bento-section-anchor"
      aria-labelledby="exp-chapter-heading"
    >
      <div className="chapter-header-bar">
        <h2 id="exp-chapter-heading" className="section-heading">
          02 · Experience &amp; Stack
        </h2>
      </div>

      <div className="bento-grid">
        <div className="bento-tile span-8" aria-labelledby="experience-heading">
          <h3 id="experience-heading" className="tile-kicker">
            Work History
          </h3>

          <div className="exp-list">
            {EXPERIENCE.map((entry) => {
              const metricsText = entry.metrics.map((m) => `${m.value} ${m.label}`).join(' · ');

              return (
                <article key={entry.id} className="exp-block">
                  <div className="exp-header">
                    <div className="exp-title-row">
                      {entry.logoUrl && (
                        <span className="org-logo-wrap" aria-hidden="true">
                          <img className="org-logo" src={entry.logoUrl} alt="" loading="lazy" />
                        </span>
                      )}
                      <div>
                        <h4 className="exp-role">{entry.title}</h4>
                        <p className="exp-org">{entry.subtitle}</p>
                      </div>
                    </div>
                    <span className="exp-period">{entry.period}</span>
                  </div>

                  <p className="exp-summary">
                    <EmphasisText text={entry.summary} />
                  </p>
                  <p className="exp-metrics-line">{metricsText}</p>

                  <div className="exp-actions-row">
                    <button
                      type="button"
                      className="exp-modal-btn"
                      onClick={(event) => handleInspectClick(entry, event)}
                    >
                      <span>View architecture &amp; highlights ({entry.highlights.length})</span>
                      <ArrowRight
                        className="tile-cta-arrow"
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="bento-tile span-4" aria-labelledby="stack-heading">
          <h3 id="stack-heading" className="tile-kicker">
            Technical Stack
          </h3>

          <div className="stack-groups">
            {PROFILE.skillGroups.map((group) => (
              <div className="stack-group" key={group.category}>
                <h4 className="stack-category">{group.category}</h4>
                <p className="stack-items">{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
