import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface ConnectBentoProps {
  copied: boolean;
  onCopyEmail: () => void;
}

const ROOM_URL = 'https://akmalxz.github.io/portfolio/';

export function ConnectBento({ copied, onCopyEmail }: ConnectBentoProps) {
  return (
    <section
      id="connect"
      className="bento-chapter bento-section-anchor"
      aria-labelledby="connect-chapter-heading"
    >
      <div className="chapter-header-bar">
        <h2 id="connect-chapter-heading" className="section-heading">
          04 · Connect &amp; References
        </h2>
      </div>

      <div className="bento-grid">
        <div className="bento-tile span-5 connect-tile" aria-labelledby="connect-heading">
          <div>
            <h3 id="connect-heading" className="tile-kicker">
              Connect
            </h3>
            <p className="connect-lead">
              Open to data engineering, AI systems architecture, and research engineering roles.
            </p>

            <div className="connect-email-row">
              <a className="connect-email-address" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <button
                type="button"
                className={`connect-copy-btn${copied ? ' is-confirmed' : ''}`}
                onClick={onCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={13} strokeWidth={1.85} aria-hidden="true" />
                ) : (
                  <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="pill-actions">
              <a className="action-pill action-pill-primary" href={`mailto:${PROFILE.email}`}>
                <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Send email</span>
              </a>

              <a className="action-pill" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a className="action-pill" href={ROOM_URL} target="_blank" rel="noreferrer">
                <span>3D Room</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="craft-hint">
            Based in Malaysia (UTC+8) · Available for full-time &amp; research collaborations.
          </p>
        </div>

        <div className="bento-tile span-7" aria-labelledby="references-heading">
          <h3 id="references-heading" className="tile-kicker">
            References
          </h3>

          <div className="ref-grid">
            {PROFILE.references.map((ref) => (
              <article className="ref-card" key={ref.email}>
                <h4 className="ref-name">{ref.name}</h4>
                <p className="ref-role">
                  {ref.role} · {ref.organization}
                </p>
                <a className="ref-email" href={`mailto:${ref.email}`}>
                  {ref.email}
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
