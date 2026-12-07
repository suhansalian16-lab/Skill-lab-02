export function SiteFooter({ agency, hasReport, onNewAudit, onPrintPdf }) {
  return (
    <footer className="site-footer no-print">
      <div className="container site-footer-inner">
        <div className="site-footer-left">
          <span className="site-footer-brand">GeoPulse</span>
          <span>·</span>
          <span>
            Client-ready GEO audits branded for {agency.agencyName || 'your agency'}
          </span>
        </div>

        <div className="site-footer-links">
          <button type="button" className="footer-link-btn" onClick={onNewAudit}>
            Audit Launcher
          </button>
          {hasReport && (
            <button type="button" className="footer-link-btn" onClick={onPrintPdf}>
              Print / Save PDF
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
