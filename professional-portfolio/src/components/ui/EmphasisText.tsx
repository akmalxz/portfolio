const HIGHLIGHT_PATTERN =
  /(\b22\.3M\+|\b22M\+|\b4\.18M\+|\b4\.18M\b|\b920K\b|\b517K\b|\b8,402\b|\b7,618\b|<50ms|\b50ms\b|\b0ms\b|<300ms|<2 seconds|\b16\s?×\s?16\b|\b25 rows\b|\b35k\b|\b20 req\/min\b|\b40%|\b95%|\b10,000\+|\b10K\+|\b40\+ hours|\b40\+ hrs|\b90%|\b100%|\b5,000\b|\b200,000\+|\b200K\+|\b247,062\b|\b31,122\b|\b800\+|\b613\b|\b32B-parameter\b|\b2030\b|\b2\.0 MB\b|hours to (?:mere )?seconds|zero-error|race conditions|Dagster|GeoPandas|PostgreSQL|FastAPI|SQLAlchemy 2\.0 AsyncIO|SQLAlchemy Core|asyncpg|TanStack Query|TileMaps|Playwright|SeleniumBase|curl_cffi|Ollama|Power BI|Sumbangan Tunai Rahmah|Gemini 2\.5 Pro|Google Sheets CMS|FAQ_Direct|dataFilter\.cjs|\[BINA_CARTA\]|responseSchema|ChromaDB RAG|Gemini RAG|LockService|Scikit-Learn|MAD Z-Scores?|OpenDOSM|MySubNasional|overview\.json|Recharts|Netlify|ETL orchestration|geospatial analytics|scalable system architecture|agentic business intelligence)/gi;

export interface EmphasisTextProps {
  text: string;
  className?: string;
}

/**
 * Editorial skimmability helper: keeps narrative prose muted while lifting key metrics,
 * outcomes, and core systems into crisp full-contrast ink.
 */
export function EmphasisText({ text, className }: EmphasisTextProps) {
  const parts = text.split(HIGHLIGHT_PATTERN);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <span key={idx} className="editorial-em">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </span>
  );
}
