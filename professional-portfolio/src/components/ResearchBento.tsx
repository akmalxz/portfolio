import { useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { AnimatedFilterBar, type FilterOption } from './ui/AnimatedFilterBar';

type PubFilter = 'All' | 'Journal' | 'Conference';

const PUB_FILTERS: readonly FilterOption<PubFilter>[] = [
  { id: 'All', label: 'All' },
  { id: 'Journal', label: 'Journal' },
  { id: 'Conference', label: 'Conference' },
];

function highlightAuthor(authors: string): ReactNode {
  const parts = authors.split(/(Asmawi[^,;]*|Ahmad Asmawi[^,;]*)/gi);
  return parts.map((part, idx) =>
    /asmawi/i.test(part) ? <strong key={idx}>{part}</strong> : <span key={idx}>{part}</span>
  );
}

export function ResearchBento() {
  const [pubFilter, setPubFilter] = useState<PubFilter>('All');

  const publications = PROFILE.publications.filter(
    (pub) => pubFilter === 'All' || pub.type === pubFilter
  );

  return (
    <section
      id="research"
      className="bento-chapter bento-section-anchor"
      aria-labelledby="research-chapter-heading"
    >
      <div className="chapter-header-bar">
        <h2 id="research-chapter-heading" className="section-heading">
          03 · Education &amp; Research
        </h2>
      </div>

      <div className="bento-grid">
        <div className="bento-tile span-5" aria-labelledby="education-heading">
          <h3 id="education-heading" className="tile-kicker">
            Education
          </h3>

          <div className="edu-stack">
            {PROFILE.education.map((edu) => (
              <article className="edu-item" key={edu.degree}>
                <div className="exp-header">
                  <div className="exp-title-row">
                    {edu.logoUrl && (
                      <span className="org-logo-wrap" aria-hidden="true">
                        <img className="org-logo" src={edu.logoUrl} alt="" loading="lazy" />
                      </span>
                    )}
                    <div>
                      <h4 className="edu-degree">{edu.degree}</h4>
                      <p className="edu-inst">{edu.institution}</p>
                    </div>
                  </div>
                  <span className="exp-period">{edu.period}</span>
                </div>
                <span className="edu-highlight-pill">{edu.highlight}</span>

                {edu.thesisTitle && (
                  <div className="edu-thesis-box">
                    <span className="edu-thesis-label">MSc Thesis</span>
                    <p className="edu-thesis-title">{edu.thesisTitle}</p>
                    {edu.thesisUrl && (
                      <a
                        className="inline-link"
                        href={edu.thesisUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Read Full Text (PDF)</span>
                        <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="bento-tile span-7" aria-labelledby="publications-heading">
          <div className="pub-tile-header">
            <h3 id="publications-heading" className="tile-kicker" style={{ margin: 0 }}>
              Publications ({publications.length})
            </h3>

            <AnimatedFilterBar
              options={PUB_FILTERS}
              activeId={pubFilter}
              onChange={setPubFilter}
              layoutGroupId="bento-pub-filter"
              ariaLabel="Filter publications"
            />
          </div>

          <ol className="pub-list">
            {publications.map((pub, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const content = (
                <>
                  <span className="pub-index">{num}</span>
                  <div className="pub-body">
                    <p className="pub-title">{pub.title}</p>
                    <p className="pub-authors">{highlightAuthor(pub.authors)}</p>
                    <div className="pub-venue-row">
                      <span className="pub-venue">{pub.venue}</span>
                      <span className="pub-type-pill">{pub.type}</span>
                    </div>
                  </div>
                  {pub.url && (
                    <ArrowUpRight
                      className="tile-arrow"
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                </>
              );

              return (
                <li key={pub.title}>
                  {pub.url ? (
                    <a className="pub-row" href={pub.url} target="_blank" rel="noreferrer">
                      {content}
                    </a>
                  ) : (
                    <div className="pub-row">{content}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
