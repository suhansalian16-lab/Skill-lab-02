import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Printer,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { CodeSnippetPanel } from './CodeSnippetPanel';

function StatusIcon({ status }) {
  if (status === 'pass') {
    return <CheckCircle2 size={17} color="var(--pass-ink)" aria-hidden="true" />;
  }
  if (status === 'warn') {
    return <AlertTriangle size={17} color="var(--warn-ink)" aria-hidden="true" />;
  }
  return <XCircle size={17} color="var(--fail-ink)" aria-hidden="true" />;
}

function CitationBadge({ status, rank }) {
  if (status === 'Cited') {
    return <span className="pill pill-pass">Cited #{rank}</span>;
  }
  if (status === 'Mentioned') {
    return <span className="pill pill-warn">Mentioned #{rank}</span>;
  }
  return <span className="pill pill-fail">Absent</span>;
}

export function ScorecardDashboard({
  report,
  agency,
  completedRoadmapIds,
  onToggleRoadmapItem,
  onOpenPdfPreview,
  onPrintPdf,
}) {
  const [engineFilter, setEngineFilter] = useState('ALL');
  const [allExpanded, setAllExpanded] = useState(true);
  const pillarsContainerRef = useRef(null);

  const clientDisplayName = agency.clientName?.trim() || report.brandName;

  const extraLift = useMemo(() => {
    return report.roadmap.reduce((acc, item) => {
      if (!item.completed && completedRoadmapIds.includes(item.id)) {
        const num = parseInt(item.impact.replace(/\D/g, ''), 10) || 0;
        return acc + num;
      }
      return acc;
    }, 0);
  }, [report.roadmap, completedRoadmapIds]);

  const simulatedScore = Math.min(98, report.overallScore + extraLift);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (simulatedScore / 100) * circumference;

  const visibleEngines =
    engineFilter === 'ALL'
      ? ['ChatGPT Search', 'Perplexity', 'Gemini AI']
      : [engineFilter];

  function handleToggleAllPillars() {
    const next = !allExpanded;
    setAllExpanded(next);
    const container = pillarsContainerRef.current;
    if (!container) return;
    container.querySelectorAll('details').forEach((detailsEl) => {
      detailsEl.open = next;
    });
  }

  function handlePillarToggle() {
    const container = pillarsContainerRef.current;
    if (!container) return;
    const allItems = Array.from(container.querySelectorAll('details'));
    setAllExpanded(allItems.every((d) => d.open));
  }

  return (
    <>
      <section className="band-hero results-hero" aria-labelledby="exec-report-heading">
        <div className="container">
          <div className="card exec-banner">
            <div
              className="score-ring-wrap"
              aria-label={`GEO Readiness Score ${simulatedScore} out of 100`}
            >
              <svg className="score-ring-svg" viewBox="0 0 132 132" aria-hidden="true">
                <circle className="score-ring-track" cx="66" cy="66" r={radius} />
                <circle
                  className="score-ring-fill"
                  cx="66"
                  cy="66"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="score-ring-center">
                <span className="score-ring-number tabular-nums">{simulatedScore}</span>
                <span className="score-ring-denom">
                  / 100 · {report.grade}
                </span>
              </div>
            </div>

            <div>
              <div className="exec-meta-row">
                <span className={`pill pill-${report.verdict.tone}`}>
                  {report.verdict.label}
                </span>
                <span className="pill pill-neutral">{report.niche}</span>
                <span className="pill pill-neutral">{report.location}</span>
                {extraLift > 0 && (
                  <span className="pill pill-brand">
                    +{extraLift} pts projected from checked fixes
                  </span>
                )}
              </div>
              <h1 id="exec-report-heading" className="exec-domain">
                {clientDisplayName}{' '}
                <span className="exec-domain-host">({report.hostname})</span>
              </h1>
              <p className="exec-summary">{report.verdict.summary}</p>
              <div className="exec-cta-row">
                <button type="button" className="btn btn-primary" onClick={onPrintPdf}>
                  <Printer size={16} aria-hidden="true" />
                  Download White-Label PDF
                </button>
                <button type="button" className="btn btn-secondary" onClick={onOpenPdfPreview}>
                  <ExternalLink size={16} aria-hidden="true" />
                  Open Print Preview
                </button>
              </div>
            </div>

            <div className="kpi-strip">
              <div className="kpi-box">
                <div className="kpi-label">AI Citation Share</div>
                <div className="kpi-value tabular-nums">{report.citationShare}%</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">30-Day Uplift</div>
                <div className="kpi-value kpi-value-pass tabular-nums">
                  +{report.projectedUplift}%
                </div>
              </div>
              <div className="kpi-box">
                <div className="kpi-label">Checks Run</div>
                <div className="kpi-value tabular-nums">12 Signals</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band-tinted results-section" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 id="pillars-heading" className="section-title">
                Core GEO Signal Breakdown
              </h2>
              <p className="section-sub">
                Four equal-weight checks showing what AI crawlers can read, trust, and quote on{' '}
                {report.hostname}.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              aria-expanded={allExpanded}
              onClick={handleToggleAllPillars}
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          <div className="pillars-grid" ref={pillarsContainerRef}>
            {report.pillars.map((pillar) => (
              <details
                key={pillar.id}
                className="pillar-card"
                open
                onToggle={handlePillarToggle}
              >
                <summary className="pillar-summary">
                  <span className="pillar-summary-left">
                    <ChevronDown size={18} className="pillar-chevron" aria-hidden="true" />
                    <span>
                      <span className="pillar-name">{pillar.title}</span>{' '}
                      <span className="pillar-weight">({pillar.weight})</span>
                    </span>
                  </span>
                  <span className="pillar-score-cluster">
                    <span className={`pill pill-${pillar.status}`}>
                      {pillar.status === 'pass'
                        ? 'Healthy'
                        : pillar.status === 'warn'
                          ? 'Needs Work'
                          : 'Critical'}
                    </span>
                    <span className="pillar-score-num tabular-nums">{pillar.score}/100</span>
                  </span>
                </summary>

                <div className="pillar-meter-wrap" aria-hidden="true">
                  <div className="bar-track">
                    <div
                      className={`bar-fill bar-fill-${pillar.status}`}
                      style={{ width: `${pillar.score}%` }}
                    />
                  </div>
                </div>

                <div className="pillar-body">
                  <p className="pillar-summary-text">{pillar.summary}</p>
                  <ul className="check-list">
                    {pillar.checks.map((check) => (
                      <li key={check.label} className="check-item">
                        <span className="check-icon">
                          <StatusIcon status={check.status} />
                        </span>
                        <div>
                          <div className="check-title">{check.label}</div>
                          <div className="check-detail">{check.detail}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band-paper results-matrix" aria-labelledby="matrix-heading">
        <div className="container">
          <div className="card">
            <div className="table-card-header">
              <div className="section-head section-head-tight">
                <div>
                  <h2 id="matrix-heading" className="section-title">
                    Where Competitors Win AI Citations
                  </h2>
                  <p className="section-sub">
                    Five buyer-intent prompts simulated for <strong>{report.niche}</strong> across
                    ChatGPT Search, Perplexity, and Gemini.
                  </p>
                </div>
                <div className="segmented-toggle" role="group" aria-label="Filter by AI engine">
                  {['ALL', 'ChatGPT Search', 'Perplexity', 'Gemini AI'].map((eng) => (
                    <button
                      key={eng}
                      type="button"
                      className="segmented-btn"
                      aria-pressed={engineFilter === eng}
                      onClick={() => setEngineFilter(eng)}
                    >
                      {eng === 'ALL' ? 'All Engines' : eng.replace(' Search', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="table-wrap">
              <table className="audit-table">
                <caption className="visually-hidden">
                  Simulated LLM prompt citation results for {report.hostname}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Buyer Prompt &amp; Diagnostic Note</th>
                    <th scope="col">Intent</th>
                    {visibleEngines.map((eng) => (
                      <th key={eng} scope="col">
                        {eng}
                      </th>
                    ))}
                    <th scope="col">Top Cited Brand</th>
                  </tr>
                </thead>
                <tbody>
                  {report.llmProbes.map((probe) => (
                    <tr key={probe.id}>
                      <td className="prompt-cell">
                        <div>&ldquo;{probe.prompt}&rdquo;</div>
                        <div className="gap-note">{probe.gapNote}</div>
                      </td>
                      <td>
                        <span className="pill pill-neutral">{probe.intent}</span>
                      </td>
                      {probe.engines
                        .filter((item) => visibleEngines.includes(item.engine))
                        .map((item) => (
                          <td key={item.engine} className="tabular-nums">
                            <CitationBadge status={item.status} rank={item.rank} />
                          </td>
                        ))}
                      <td className="winner-cell">{probe.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="band-deep results-action" aria-labelledby="roadmap-section-heading">
        <div className="container">
          <div className="dark-section-heading">
            <h2 id="roadmap-section-heading" className="section-title">
              30-Day Fix Plan &amp; Starter Files
            </h2>
            <p className="dark-section-sub">
              Walk clients through the priority checklist on the left, then hand their developer the
              ready-to-ship files on the right.
            </p>
          </div>

          <div className="action-split">
            <div className="card card-pad">
              <div className="card-header">
                <div>
                  <h3 className="card-title">Priority Fix Roadmap</h3>
                  <p className="card-desc">
                    Check off items to preview projected GEO score lift live.
                  </p>
                </div>
                <span className="pill pill-brand">
                  <TrendingUp size={13} aria-hidden="true" />
                  Live Estimator
                </span>
              </div>

              <ul className="roadmap-list">
                {report.roadmap.map((item) => {
                  const isDone = item.completed || completedRoadmapIds.includes(item.id);
                  const checkboxId = `roadmap-${item.id}`;
                  return (
                    <li
                      key={item.id}
                      className={`roadmap-item ${isDone ? 'is-checked' : ''}`}
                    >
                      <input
                        id={checkboxId}
                        type="checkbox"
                        className="roadmap-checkbox"
                        checked={isDone}
                        disabled={item.completed}
                        onChange={() => onToggleRoadmapItem(item.id)}
                      />
                      <label htmlFor={checkboxId} className="roadmap-label">
                        <div className="roadmap-title">{item.title}</div>
                        <div className="roadmap-desc">{item.description}</div>
                        <div className="roadmap-tags">
                          <span className="pill pill-neutral">{item.priority}</span>
                          <span className="pill pill-neutral">{item.effort}</span>
                          <span className="pill pill-pass">{item.impact}</span>
                          {item.completed && (
                            <span className="pill pill-pass">Already Passing</span>
                          )}
                        </div>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <CodeSnippetPanel snippets={report.snippets} />
          </div>
        </div>
      </section>
    </>
  );
}
