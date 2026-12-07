import { ArrowLeft, Printer } from 'lucide-react';

export function PrintableScorecard({
  report,
  agency,
  isPreviewMode,
  onBackToDashboard,
  onPrintPdf,
}) {
  const clientName = agency.clientName?.trim() || report.brandName;
  const initials = (agency.agencyName || 'NS')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className={isPreviewMode ? 'band-tinted report-preview-page' : ''}>
      <div className={isPreviewMode ? 'container' : ''}>
        <div className="print-sheet-wrapper">
          {isPreviewMode && (
            <div className="print-preview-bar no-print">
              <button type="button" className="btn btn-secondary" onClick={onBackToDashboard}>
                <ArrowLeft size={16} aria-hidden="true" />
                Back to Dashboard
              </button>
              <button type="button" className="btn btn-primary" onClick={onPrintPdf}>
                <Printer size={16} aria-hidden="true" />
                Save / Print White-Label PDF
              </button>
            </div>
          )}

          <article className="print-sheet" aria-label="White-label PDF Audit Report">
            <header className="report-header-bar">
              <div className="report-agency-block">
                <div className="agency-logo-box" aria-hidden="true">
                  {agency.logoUrl ? <img src={agency.logoUrl} alt="" /> : initials || 'NS'}
                </div>
                <div>
                  <div className="report-agency-name">
                    {agency.agencyName || 'Digital Growth Agency'}
                  </div>
                  <div className="report-agency-sub">
                    Generative Engine Optimization (GEO) Executive Audit
                  </div>
                </div>
              </div>

              <div className="report-meta-block">
                <div>
                  <strong>Prepared for:</strong> {clientName}
                </div>
                <div>
                  <strong>Domain:</strong> {report.hostname}
                </div>
                <div>
                  <strong>Audit Date:</strong> {report.generatedAt}
                </div>
              </div>
            </header>

            <section>
              <div className="exec-meta-row">
                <span className={`pill pill-${report.verdict.tone}`}>{report.verdict.label}</span>
                <span className="pill pill-neutral">{report.niche}</span>
                <span className="pill pill-neutral">{report.location}</span>
              </div>
              <h1 className="report-title">AI Search Visibility Scorecard: {clientName}</h1>
              <p className="report-lead">{report.verdict.summary}</p>

              <div className="report-kpi-grid">
                <div className="kpi-box">
                  <div className="kpi-label">GEO Score</div>
                  <div className="kpi-value tabular-nums">
                    {report.overallScore}/100 ({report.grade})
                  </div>
                </div>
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
                  <div className="kpi-label">Prompts Audited</div>
                  <div className="kpi-value tabular-nums">{report.llmProbes.length} Queries</div>
                </div>
              </div>
            </section>

            <section className="report-section">
              <h2 className="report-section-title">1. Technical &amp; Content GEO Pillar Scores</h2>
              <div className="report-pillar-grid">
                {report.pillars.map((pillar) => (
                  <div key={pillar.id} className="report-pillar-box">
                    <div className="report-pillar-head">
                      <strong>{pillar.title}</strong>
                      <span className={`pill pill-${pillar.status} tabular-nums`}>
                        {pillar.score}/100
                      </span>
                    </div>
                    <p className="report-pillar-summary">{pillar.summary}</p>
                    <ul className="report-check-list">
                      {pillar.checks.map((c) => (
                        <li key={c.label}>
                          <strong>{c.label}:</strong> {c.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="report-section">
              <h2 className="report-section-title">2. Niche AI Answer Engine Visibility</h2>
              <div className="report-table-wrap">
                <table className="audit-table">
                  <thead>
                    <tr>
                      <th scope="col">Buyer Prompt</th>
                      <th scope="col">ChatGPT</th>
                      <th scope="col">Perplexity</th>
                      <th scope="col">Gemini</th>
                      <th scope="col">Top Cited</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.llmProbes.map((probe) => (
                      <tr key={probe.id}>
                        <td className="report-prompt-cell">&ldquo;{probe.prompt}&rdquo;</td>
                        {probe.engines.map((eng) => (
                          <td key={eng.engine} className="report-cell tabular-nums">
                            {eng.status === 'Cited'
                              ? `Cited (#${eng.rank})`
                              : eng.status === 'Mentioned'
                                ? `Mentioned (#${eng.rank})`
                                : 'Absent'}
                          </td>
                        ))}
                        <td className="report-cell winner-cell">{probe.winner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="report-section">
              <h2 className="report-section-title">3. Priority 30-Day Implementation Plan</h2>
              <ol className="report-roadmap-list">
                {report.roadmap.map((item) => (
                  <li key={item.id}>
                    <strong>{item.title}</strong> ({item.priority} · {item.effort} · Expected{' '}
                    {item.impact}) —{' '}
                    <span className="report-roadmap-desc">{item.description}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="report-section">
              <h2 className="report-section-title">4. Recommended /llms.txt Starter File</h2>
              <div className="code-surface">
                <pre className="code-pre">
                  <code>{report.snippets.llmsTxt}</code>
                </pre>
              </div>
            </section>

            <footer className="report-footer">
              <span>
                Prepared by <strong>{agency.preparedBy || agency.agencyName}</strong>
              </span>
              <span>
                Confidential GEO Audit for {clientName} ({report.url})
              </span>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
