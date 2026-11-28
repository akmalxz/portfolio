export interface ProjectVisualProps {
  projectId: string;
  compact?: boolean;
  expanded?: boolean;
}

const WINDOW_META: Record<string, { url: string; badge: string }> = {
  'proj-demographics': { url: 'demographics.gov.my/mobility', badge: '<50ms' },
  'proj-plan-ai': { url: 'plan-ai.local/spatial-audit', badge: '32B RAG' },
  'proj-rag-chatbot': { url: 'bi-portal.internal/chat', badge: '0ms RAM' },
  'proj-banci-ekonomi': { url: 'banci-ekonomi/dagster', badge: 'Passed' },
  'proj-datathon-judging': { url: 'datathon.live/board', badge: 'LIVE' },
  'proj-subnasional-radar': { url: 'subnasional-poverty.netlify.app', badge: '613 DUNs' },
  'exp-nbdac-dosm': { url: 'nbdac-warehouse/dagster', badge: '4.18M → 517K' },
  'exp-utp-researcher': { url: 'utp.edu.my/mooc-ml', badge: '5,000 logs' },
};

const MOBILITY_HEATMAP: readonly (readonly number[])[] = [
  [4, 1, 2, 0, 1, 0, 1, 0],
  [1, 4, 3, 1, 0, 1, 0, 0],
  [0, 1, 4, 2, 1, 1, 0, 1],
  [1, 0, 2, 4, 1, 0, 1, 0],
  [0, 1, 2, 1, 4, 2, 1, 0],
  [0, 0, 1, 1, 1, 4, 1, 0],
  [0, 0, 1, 0, 0, 1, 4, 2],
  [0, 0, 1, 0, 0, 0, 2, 4],
];

/**
 * Realistic, light-mode mini application UI mockups representing each project.
 */
export function ProjectVisual({ projectId, compact = false, expanded = false }: ProjectVisualProps) {
  const meta = WINDOW_META[projectId] ?? { url: 'app.local', badge: 'Live' };

  return (
    <div
      className={`pv-window${compact ? ' is-compact' : ''}${expanded ? ' is-expanded' : ''}`}
      aria-hidden="true"
    >
      <div className="pv-chrome">
        <span className="pv-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pv-url">{meta.url}</span>
        <span className={`pv-chrome-badge${projectId === 'proj-datathon-judging' ? ' is-live' : ''}`}>
          {meta.badge}
        </span>
      </div>

      <div className="pv-body">
        {projectId === 'proj-demographics' && (
          <div className="pv-ui-demographics">
            <div className="pv-mobility-split">
              <div className="pv-heatmap-wrap">
                <div className="pv-heatmap">
                  {MOBILITY_HEATMAP.flatMap((row, rIdx) =>
                    row.map((level, cIdx) => (
                      <span
                        key={`${rIdx}-${cIdx}`}
                        className={`pv-hm-cell${level > 0 ? ` l${level}` : ''}`}
                      />
                    ))
                  )}
                </div>
                <span className="pv-hm-tooltip">KDH → SGR</span>
              </div>

              <div className="pv-table-rows">
                <div className="pv-table-row">
                  <span className="pv-row-name">Retention</span>
                  <span className="pv-bar-track">
                    <span className="pv-bar-fill is-accent" style={{ width: '68%' }} />
                  </span>
                  <span className="pv-row-val">68%</span>
                </div>
                <div className="pv-table-row">
                  <span className="pv-row-name">Interstate</span>
                  <span className="pv-bar-track">
                    <span className="pv-bar-fill is-amber" style={{ width: '32%' }} />
                  </span>
                  <span className="pv-row-val">32%</span>
                </div>
                <div className="pv-table-row">
                  <span className="pv-row-name">STR Match</span>
                  <span className="pv-bar-track">
                    <span className="pv-bar-fill is-teal" style={{ width: '41%' }} />
                  </span>
                  <span className="pv-row-val">41%</span>
                </div>
              </div>
            </div>
            <div className="pv-window-footer">
              <span>16×16 State Mobility · 22.3M+</span>
              <span>asyncpg · &lt;50ms</span>
            </div>
          </div>
        )}

        {projectId === 'proj-plan-ai' && (
          <div className="pv-ui-plan">
            <div className="pv-ui-split">
              <svg className="pv-geo-svg" viewBox="0 0 150 74" fill="none">
                <rect x="1" y="1" width="148" height="72" rx="6" fill="var(--surface-solid)" stroke="var(--border)" />
                <path
                  d="M12 20 H138 M12 38 H138 M12 56 H138 M42 8 V66 M78 8 V66 M114 8 V66"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <polygon
                  points="34,24 78,16 106,42 68,60 28,46"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                />
                <polygon
                  points="78,16 118,22 126,48 106,42"
                  fill="rgba(217, 119, 6, 0.14)"
                  stroke="#d97706"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                />
                <circle cx="68" cy="36" r="3" fill="var(--accent)" />
              </svg>
              <div className="pv-audit-card">
                <span className="pv-audit-status">Compliant ✓</span>
                <span className="pv-audit-line">Buffer: 42m</span>
                <span className="pv-audit-line">2030 Sprawl: +14%</span>
              </div>
            </div>
            <div className="pv-mini-kpis">
              <span>
                <strong>NDVI</strong> 0.41
              </span>
              <span>
                <strong>Zone</strong> Mixed
              </span>
              <span>
                <strong>RAG</strong> Cited
              </span>
            </div>
            <div className="pv-window-footer">
              <span>Sentinel-2 + OSM</span>
              <span>ChromaDB RAG</span>
            </div>
          </div>
        )}

        {projectId === 'proj-rag-chatbot' && (
          <div className="pv-ui-chat">
            <div className="pv-lane-row">
              <span className="pv-lane-tag">CMS</span>
              <span className="pv-dag-step">3-Tab Sheets</span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step">RAM 10m</span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step">Viewer</span>
            </div>
            <div className="pv-chat-reply">
              <div className="pv-mini-chart">
                <span style={{ height: '42%' }} />
                <span style={{ height: '66%' }} />
                <span style={{ height: '54%' }} />
                <span className="is-accent" style={{ height: '94%' }} />
              </div>
              <div className="pv-chat-meta">
                <strong>Gemini 2.5 · [BINA_CARTA]</strong>
                <span>FAQ 0-tok · Top-25 Agg</span>
              </div>
            </div>
            <div className="pv-window-footer">
              <span>35k char cap · 4 contexts</span>
              <span>20 req/m guard</span>
            </div>
          </div>
        )}

        {projectId === 'proj-banci-ekonomi' && (
          <div className="pv-ui-etl">
            <div className="pv-dag-row">
              <span className="pv-dag-step">
                <i className="pv-ok-dot" /> Ingest
              </span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step">
                <i className="pv-ok-dot" /> Cleanse
              </span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step">
                <i className="pv-ok-dot" /> Validate
              </span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step is-accent">Release ✓</span>
            </div>
            <div className="pv-table-rows">
              <div className="pv-table-row">
                <span className="pv-row-name">Totals</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-emerald" style={{ width: '100%' }} />
                </span>
                <span className="pv-row-val">100%</span>
              </div>
              <div className="pv-table-row">
                <span className="pv-row-name">Schema</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-accent" style={{ width: '100%' }} />
                </span>
                <span className="pv-row-val">48/48</span>
              </div>
            </div>
            <div className="pv-window-footer">
              <span>Run: 4m 12s (-90%)</span>
              <span>Totals: 100% matched</span>
            </div>
          </div>
        )}

        {projectId === 'proj-datathon-judging' && (
          <div className="pv-ui-leaderboard">
            <div className="pv-table-rows">
              <div className="pv-table-row is-highlight">
                <span className="pv-row-name">#1 Alpha</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-accent" style={{ width: '96%' }} />
                </span>
                <span className="pv-row-val">96.4</span>
              </div>
              <div className="pv-table-row">
                <span className="pv-row-name">#2 Nova</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-muted" style={{ width: '88%' }} />
                </span>
                <span className="pv-row-val">93.8</span>
              </div>
              <div className="pv-table-row">
                <span className="pv-row-name">#3 Orbit</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-muted" style={{ width: '81%' }} />
                </span>
                <span className="pv-row-val">91.2</span>
              </div>
            </div>
            <div className="pv-window-footer">
              <span>LockService Mutex</span>
              <span>0 write conflicts</span>
            </div>
          </div>
        )}

        {projectId === 'proj-subnasional-radar' && (
          <div className="pv-ui-radar-wrap">
            <div className="pv-ui-radar">
              <div className="pv-radar-scatter">
                <svg className="pv-radar-svg" viewBox="0 0 156 76" fill="none">
                  <line
                    x1="78"
                    y1="4"
                    x2="78"
                    y2="72"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="2.5 2.5"
                  />
                  <line
                    x1="6"
                    y1="38"
                    x2="150"
                    y2="38"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="2.5 2.5"
                  />
                  <circle cx="30" cy="18" r="2.8" fill="#dc2626" opacity="0.85" />
                  <circle cx="44" cy="14" r="2.2" fill="#dc2626" opacity="0.7" />
                  <circle cx="56" cy="26" r="2.2" fill="#dc2626" opacity="0.7" />
                  <circle cx="20" cy="13" r="6" fill="rgba(220, 38, 38, 0.16)" />
                  <circle cx="20" cy="13" r="2.8" fill="#dc2626" />
                  <circle cx="106" cy="22" r="2.6" fill="#d97706" opacity="0.85" />
                  <circle cx="126" cy="17" r="2.3" fill="#d97706" opacity="0.75" />
                  <circle cx="38" cy="54" r="2.3" fill="#7c3aed" opacity="0.8" />
                  <circle cx="56" cy="60" r="2.3" fill="#7c3aed" opacity="0.7" />
                  <circle cx="102" cy="52" r="2.6" fill="#0d9488" opacity="0.85" />
                  <circle cx="122" cy="60" r="2.3" fill="#0d9488" opacity="0.7" />
                  <circle cx="136" cy="49" r="2.2" fill="#0d9488" opacity="0.75" />
                </svg>
                <span className="pv-radar-tooltip">Pitas · z +3.4</span>
              </div>

              <svg className="pv-malaysia-svg" viewBox="0 0 132 76" fill="none">
                <path
                  d="M12 14 L26 10 L36 28 L42 48 L34 62 L22 54 L14 36 Z"
                  fill="rgba(13, 148, 136, 0.14)"
                  stroke="#0d9488"
                  strokeWidth="1.2"
                />
                <circle cx="24" cy="24" r="2.4" fill="#dc2626" />
                <circle cx="32" cy="46" r="2" fill="#d97706" />
                <path
                  d="M58 52 L82 42 L102 24 L120 14 L128 26 L110 40 L88 58 L64 62 Z"
                  fill="rgba(220, 38, 38, 0.12)"
                  stroke="#dc2626"
                  strokeWidth="1.2"
                />
                <circle cx="116" cy="22" r="3" fill="#dc2626" />
                <circle cx="84" cy="48" r="2.2" fill="#0d9488" />
              </svg>
            </div>

            {(expanded || !compact) && (
              <div className="pv-radar-legend">
                <span>
                  <i className="pv-arch-dot is-red" /> 148 Kurang Peluang
                </span>
                <span>
                  <i className="pv-arch-dot is-amber" /> 82 Perniagaan
                </span>
                <span>
                  <i className="pv-arch-dot is-violet" /> 77 Warga Emas
                </span>
                <span>
                  <i className="pv-arch-dot is-teal" /> 306 Bawah Median
                </span>
              </div>
            )}
          </div>
        )}

        {projectId === 'exp-nbdac-dosm' && (
          <div className="pv-ui-demographics">
            <div className="pv-table-rows">
              <div className="pv-table-row">
                <span className="pv-row-name">rentals</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-muted" style={{ width: '100%' }} />
                </span>
                <span className="pv-row-val">4.18M</span>
              </div>
              <div className="pv-table-row">
                <span className="pv-row-name">master</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-amber" style={{ width: '48%' }} />
                </span>
                <span className="pv-row-val">920K</span>
              </div>
              <div className="pv-table-row is-highlight">
                <span className="pv-row-name">clean</span>
                <span className="pv-bar-track">
                  <span className="pv-bar-fill is-accent" style={{ width: '28%' }} />
                </span>
                <span className="pv-row-val">517K</span>
              </div>
            </div>
            <div className="pv-window-footer">
              <span>7,618 → 80 types · 100% ref_num</span>
              <span>16 States · 100 Districts</span>
            </div>
          </div>
        )}

        {projectId === 'exp-utp-researcher' && (
          <div className="pv-ui-etl">
            <div className="pv-dag-row">
              <span className="pv-dag-step">5,000 MOOC Logs</span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step">K-Means + RF</span>
              <span className="pv-arrow">→</span>
              <span className="pv-dag-step is-accent">2 Papers &amp; Grants</span>
            </div>
            <div className="pv-window-footer">
              <span>Scikit-Learn Feature Eng</span>
              <span>Published Findings</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
