import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { EmphasisText } from './ui/EmphasisText';

export interface HeroBentoProps {
  copied: boolean;
  onCopyEmail: () => void;
}

const SNAPSHOT_ITEMS = [
  { label: 'Currently', value: 'Data Engineer & AI Developer · NBDAC, DOSM' },
  { label: 'Focus', value: 'Dagster ETL · Geospatial · RAG Systems' },
  { label: 'Education', value: 'MSc Information Technology (UiTM)' },
  { label: 'Based in', value: 'Malaysia · English & Bahasa Malaysia' },
] as const;

export function HeroBento({ copied, onCopyEmail }: HeroBentoProps) {
  return (
    <div id="top" className="bento-chapter bento-section-anchor">
      <div className="bento-grid">
        <section className="bento-tile span-8 hero-tile" aria-label="Introduction">
          <div className="hero-top">
            <div className="hero-identity">
              <img
                className="hero-avatar"
                src={PROFILE.avatarUrl ?? './avatar.jpg'}
                alt={PROFILE.shortName}
              />
              <div>
                <h1 className="hero-name">{PROFILE.name}</h1>
                <p className="hero-role">{PROFILE.role}</p>
              </div>
            </div>

            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.status}</span>
            </span>
          </div>

          <div className="hero-bio">
            {PROFILE.aboutBody.map((paragraph) => (
              <p key={paragraph}>
                <EmphasisText text={paragraph} />
              </p>
            ))}
          </div>

          <div className="pill-actions">
            <a className="action-pill action-pill-primary" href={`mailto:${PROFILE.email}`}>
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Get in touch</span>
            </a>

            <button
              type="button"
              className={`action-pill${copied ? ' action-pill-confirmed' : ''}`}
              onClick={onCopyEmail}
              aria-label={`Copy email address ${PROFILE.email}`}
            >
              {copied ? (
                <Check size={14} strokeWidth={1.85} aria-hidden="true" />
              ) : (
                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy email'}</span>
            </button>

            <a className="action-pill" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a className="action-pill" href="./3d/" target="_blank" rel="noreferrer">
              <span>3D Room</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </section>

        <aside className="bento-tile span-4 snapshot-tile" aria-label="At a glance">
          <h2 className="tile-kicker" style={{ marginBottom: '0.25rem' }}>
            At a glance
          </h2>

          <dl className="snapshot-list">
            {SNAPSHOT_ITEMS.map((item) => (
              <div className="snapshot-row" key={item.label}>
                <dt className="snapshot-label">{item.label}</dt>
                <dd className="snapshot-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}
