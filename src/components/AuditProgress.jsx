import { CheckCircle2, Circle, FastForward, Loader2 } from 'lucide-react';
import { CRAWL_STEPS } from '../engine/auditGenerator';

export function AuditProgress({ request, activeStepIndex, onSkip }) {
  const progressValue = Math.min(
    100,
    Math.round(((activeStepIndex + 1) / CRAWL_STEPS.length) * 100)
  );

  return (
    <section className="band-paper progress-page" aria-labelledby="progress-heading">
      <div className="container">
        <div className="card card-pad progress-shell">
          <div className="card-header">
            <div>
              <span className="pill pill-brand">Running GEO Inspection</span>
              <h1 id="progress-heading" className="progress-heading">
                Auditing {request.url}
              </h1>
              <p className="card-desc">
                Niche: <strong>{request.niche}</strong>
                {request.location ? ` · ${request.location}` : ''}
              </p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={onSkip}>
              <FastForward size={16} aria-hidden="true" />
              Skip to Report
            </button>
          </div>

          <progress
            className="progress-bar-native"
            value={progressValue}
            max={100}
            aria-label="Audit completion progress"
          />

          <ol className="crawl-step-list">
            {CRAWL_STEPS.map((step, idx) => {
              const isDone = idx < activeStepIndex;
              const isActive = idx === activeStepIndex;
              return (
                <li
                  key={step.id}
                  className={`crawl-step-item ${isDone ? 'is-done' : ''} ${isActive ? 'is-active' : ''}`}
                >
                  <span className="crawl-step-icon" aria-hidden="true">
                    {isDone ? (
                      <CheckCircle2 size={18} color="var(--pass-ink)" />
                    ) : isActive ? (
                      <Loader2 size={18} color="var(--brand)" className="spin-slow" />
                    ) : (
                      <Circle size={18} color="var(--border-control)" />
                    )}
                  </span>
                  <div>
                    <div className="crawl-step-label">{step.label}</div>
                    <div className="crawl-step-detail">{step.detail}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
