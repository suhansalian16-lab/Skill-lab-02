import { FileText, LayoutDashboard, Moon, PlusCircle, Printer, Radar, Sun } from 'lucide-react';

export function Header({
  agency,
  theme,
  onToggleTheme,
  hasReport,
  viewMode,
  onChangeViewMode,
  onNewAudit,
  onPrintPdf,
}) {
  const isDark = theme === 'dark';

  return (
    <header className="topbar no-print">
      <div className="container topbar-inner">
        <button
          type="button"
          className="brand-lockup"
          onClick={onNewAudit}
          aria-label="Return to GEO Audit Launcher"
        >
          <span className="brand-badge" aria-hidden="true">
            {agency.logoUrl ? (
              <img src={agency.logoUrl} alt="" className="brand-badge-img" />
            ) : (
              <Radar size={18} />
            )}
          </span>
          <span className="brand-meta">
            <span className="brand-title">
              GeoPulse
              <span className="brand-tag">Client Audit</span>
            </span>
            <span className="brand-sub">
              {agency.agencyName || 'Agency Audit Workspace'}
            </span>
          </span>
        </button>

        <nav className="topbar-actions" aria-label="Site navigation and workspace controls">
          {!hasReport && (
            <div className="topbar-links">
              <a className="topbar-link" href="#audit-form-heading">
                Run an audit
              </a>
              <a className="topbar-link" href="#methodology-heading">
                Methodology
              </a>
            </div>
          )}

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-pressed={!isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <>
                <Sun size={15} aria-hidden="true" />
                Light
              </>
            ) : (
              <>
                <Moon size={15} aria-hidden="true" />
                Dark
              </>
            )}
          </button>

          {hasReport && (
            <>
              <div className="segmented-toggle" role="group" aria-label="Report view mode">
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={viewMode === 'dashboard'}
                  onClick={() => onChangeViewMode('dashboard')}
                >
                  <LayoutDashboard size={16} aria-hidden="true" />
                  Dashboard
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={viewMode === 'preview'}
                  onClick={() => onChangeViewMode('preview')}
                >
                  <FileText size={16} aria-hidden="true" />
                  PDF Preview
                </button>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onNewAudit}
              >
                <PlusCircle size={16} aria-hidden="true" />
                New Audit
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={onPrintPdf}
              >
                <Printer size={16} aria-hidden="true" />
                Export White-Label PDF
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
