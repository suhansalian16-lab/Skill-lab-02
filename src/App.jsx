import { useEffect, useState } from 'react';
import { AuditLauncher } from './components/AuditLauncher';
import { AuditProgress } from './components/AuditProgress';
import { Header } from './components/Header';
import { PrintableScorecard } from './components/PrintableScorecard';
import { ScorecardDashboard } from './components/ScorecardDashboard';
import { SiteFooter } from './components/SiteFooter';
import { DEFAULT_AGENCY_CONFIG } from './data/presets';
import { CRAWL_STEPS, buildAuditReportSync } from './engine/auditGenerator';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('geopulse-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [agency, setAgency] = useState(DEFAULT_AGENCY_CONFIG);
  const [stage, setStage] = useState('launcher'); // 'launcher' | 'running' | 'report'
  const [viewMode, setViewMode] = useState('dashboard'); // 'dashboard' | 'preview'
  const [activeRequest, setActiveRequest] = useState(null);
  const [crawlStepIndex, setCrawlStepIndex] = useState(0);
  const [report, setReport] = useState(null);
  const [completedRoadmapIds, setCompletedRoadmapIds] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('geopulse-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--brand', agency.accentColor || '#C64520');
  }, [agency.accentColor]);

  useEffect(() => {
    if (stage !== 'running' || !activeRequest) return undefined;

    const timer = setInterval(() => {
      setCrawlStepIndex((prev) => {
        if (prev + 1 >= CRAWL_STEPS.length) {
          clearInterval(timer);
          const generated = buildAuditReportSync(activeRequest);
          setReport(generated);
          setCompletedRoadmapIds([]);
          setViewMode('dashboard');
          setStage('report');
          return prev;
        }
        return prev + 1;
      });
    }, 420);

    return () => clearInterval(timer);
  }, [stage, activeRequest]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleStartAudit(request, clientNameOverride) {
    if (clientNameOverride !== undefined) {
      setAgency((prev) => ({ ...prev, clientName: clientNameOverride }));
    }
    setActiveRequest(request);
    setCrawlStepIndex(0);
    setStage('running');
  }

  function handleSkipProgress() {
    if (!activeRequest) return;
    const generated = buildAuditReportSync(activeRequest);
    setReport(generated);
    setCompletedRoadmapIds([]);
    setViewMode('dashboard');
    setStage('report');
  }

  function handleNewAudit() {
    setStage('launcher');
    setViewMode('dashboard');
  }

  function handleToggleRoadmapItem(itemId) {
    setCompletedRoadmapIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  }

  function handlePrintPdf() {
    window.print();
  }

  const hasReport = stage === 'report' && Boolean(report);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Header
        agency={agency}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        hasReport={hasReport}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onNewAudit={handleNewAudit}
        onPrintPdf={handlePrintPdf}
      />

      <main id="main-content" className="main-workspace">
        {stage === 'launcher' && (
          <AuditLauncher
            agency={agency}
            onUpdateAgency={setAgency}
            onStartAudit={handleStartAudit}
          />
        )}

        {stage === 'running' && activeRequest && (
          <AuditProgress
            request={activeRequest}
            activeStepIndex={crawlStepIndex}
            onSkip={handleSkipProgress}
          />
        )}

        {hasReport && (
          <>
            {viewMode === 'dashboard' ? (
              <>
                <div className="no-print">
                  <ScorecardDashboard
                    report={report}
                    agency={agency}
                    completedRoadmapIds={completedRoadmapIds}
                    onToggleRoadmapItem={handleToggleRoadmapItem}
                    onOpenPdfPreview={() => setViewMode('preview')}
                    onPrintPdf={handlePrintPdf}
                  />
                </div>
                <div className="print-only-container">
                  <PrintableScorecard
                    report={report}
                    agency={agency}
                    isPreviewMode={false}
                    onBackToDashboard={() => setViewMode('dashboard')}
                    onPrintPdf={handlePrintPdf}
                  />
                </div>
              </>
            ) : (
              <PrintableScorecard
                report={report}
                agency={agency}
                isPreviewMode
                onBackToDashboard={() => setViewMode('dashboard')}
                onPrintPdf={handlePrintPdf}
              />
            )}
          </>
        )}
      </main>

      <SiteFooter
        agency={agency}
        hasReport={hasReport}
        onNewAudit={handleNewAudit}
        onPrintPdf={handlePrintPdf}
      />
    </div>
  );
}
