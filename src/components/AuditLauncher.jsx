import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Globe,
  MapPin,
  Palette,
  Upload,
} from 'lucide-react';
import {
  AUDIT_PILLARS_PREVIEW,
  BRAND_SWATCHES,
  DEMO_PRESETS,
  HERO_PREVIEW_STATES,
  NICHE_OPTIONS,
} from '../data/presets';
import { normalizeUrl } from '../engine/auditGenerator';

export function AuditLauncher({ agency, onUpdateAgency, onStartAudit }) {
  const [url, setUrl] = useState('');
  const [niche, setNiche] = useState(NICHE_OPTIONS[0]);
  const [customNiche, setCustomNiche] = useState('');
  const [location, setLocation] = useState('');
  const [urlError, setUrlError] = useState('');
  const [nicheError, setNicheError] = useState('');
  const [previewPhase, setPreviewPhase] = useState('before');

  const urlInputRef = useRef(null);
  const customNicheRef = useRef(null);
  const fileInputRef = useRef(null);

  const isCustomNiche = niche === '__custom__';
  const resolvedNiche = isCustomNiche ? customNiche.trim() : niche;
  const activePreview = HERO_PREVIEW_STATES[previewPhase];

  function validateUrl(value) {
    const normalized = normalizeUrl(value);
    if (!normalized || !normalized.includes('.')) {
      return 'Enter a valid domain or URL, such as brightsmileaustin.com';
    }
    return '';
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextUrlError = validateUrl(url);
    const nextNicheError = !resolvedNiche
      ? 'Enter the client niche so we can run relevant buyer queries.'
      : '';

    setUrlError(nextUrlError);
    setNicheError(nextNicheError);

    if (nextUrlError) {
      urlInputRef.current?.focus();
      return;
    }
    if (nextNicheError) {
      customNicheRef.current?.focus();
      return;
    }

    onStartAudit({
      url: normalizeUrl(url),
      niche: resolvedNiche,
      location: location.trim(),
    });
  }

  function handlePresetClick(preset) {
    setUrlError('');
    setNicheError('');
    setUrl(preset.request.url);
    if (NICHE_OPTIONS.includes(preset.request.niche)) {
      setNiche(preset.request.niche);
      setCustomNiche('');
    } else {
      setNiche('__custom__');
      setCustomNiche(preset.request.niche);
    }
    setLocation(preset.request.location);
    onUpdateAgency({
      ...agency,
      clientName: preset.clientName,
    });
    onStartAudit(preset.request, preset.clientName);
  }

  function handleLogoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateAgency({ ...agency, logoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  }

  const initials = (agency.agencyName || 'NS')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('');

  return (
    <>
      <section className="band-hero launcher-hero" aria-labelledby="hero-heading">
        <div className="container hero-split">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              Live AI Search Diagnostics
            </div>
            <h1 id="hero-heading" className="hero-title">
              Build client visibility in the new era of AI search.
            </h1>
            <p className="hero-subtitle prose">
              See why answer engines cite your clients—or their competitors. GeoPulse checks{' '}
              <code className="mono-inline">llms.txt</code>, homepage JSON-LD schema, FAQ clarity,
              and named entity coverage, then creates a client-ready scorecard in your agency brand.
            </p>
            <a className="btn btn-hero" href="#audit-form-heading">
              Start a client audit
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <aside className="hero-preview-card" aria-label="Interactive GEO score before and after preview">
            <div className="hero-preview-top">
              <span className="hero-preview-domain">brightsmileaustin.com</span>
              <div className="segmented-toggle" role="group" aria-label="Preview state">
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={previewPhase === 'before'}
                  onClick={() => setPreviewPhase('before')}
                >
                  Before
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={previewPhase === 'after'}
                  onClick={() => setPreviewPhase('after')}
                >
                  After Fixes
                </button>
              </div>
            </div>

            <div className="hero-preview-score-row">
              <div>
                <span className="hero-preview-num tabular-nums">{activePreview.score}</span>
                <span className="hero-preview-denom"> / 100 GEO Score</span>
              </div>
              <span className={`pill pill-${activePreview.tone}`}>{activePreview.status}</span>
            </div>

            <div className="hero-bars">
              {activePreview.bars.map((bar) => (
                <div key={bar.name} className="hero-bar-item">
                  <div className="hero-bar-meta">
                    <span>{bar.name}</span>
                    <span className="tabular-nums">{bar.value}%</span>
                  </div>
                  <div className="bar-track" aria-hidden="true">
                    <div
                      className={`bar-fill bar-fill-${bar.tone}`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-engine-row">
              {activePreview.engines.map((eng) => (
                <span key={eng.name} className={`pill pill-${eng.tone}`}>
                  {eng.name}: {eng.state}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="platform-strip" aria-label="Supported AI search platforms">
        <div className="container platform-strip-inner">
          <span className="platform-strip-label">Visibility checks for</span>
          <div className="platform-list">
            <span className="platform-name">ChatGPT Search</span>
            <span className="platform-name">Perplexity</span>
            <span className="platform-name">Gemini AI</span>
          </div>
        </div>
      </section>

      <section className="band-tinted launcher-form-section" aria-labelledby="audit-form-heading">
        <div className="container launcher-grid">
          <div className="card card-pad">
            <div className="card-header">
              <div>
                <h2 id="audit-form-heading" className="card-title">
                  Start a Client Audit
                </h2>
                <p className="card-desc">
                  Runs a simulated homepage signal check and tests five high-intent buyer queries.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="client-url">
                  Client Website URL <span aria-hidden="true">*</span>
                </label>
                <span id="client-url-hint" className="field-hint">
                  Enter a domain or full URL, such as brightsmileaustin.com or https://veloflow.io
                </span>
                <div className="input-with-icon">
                  <Globe size={18} className="input-icon-left" aria-hidden="true" />
                  <input
                    ref={urlInputRef}
                    id="client-url"
                    name="url"
                    type="url"
                    className="input"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      if (urlError) setUrlError('');
                    }}
                    onBlur={() => {
                      if (url.trim()) setUrlError(validateUrl(url));
                    }}
                    placeholder="https://clientdomain.com"
                    required
                    autoComplete="url"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-invalid={urlError ? 'true' : 'false'}
                    aria-describedby={urlError ? 'client-url-hint client-url-error' : 'client-url-hint'}
                  />
                </div>
                <div
                  id="client-url-error"
                  className={`error-msg ${urlError ? 'is-visible' : ''}`}
                >
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{urlError || 'Enter a valid domain or URL.'}</span>
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="target-niche">
                    Target Industry / Niche <span aria-hidden="true">*</span>
                  </label>
                  <span id="niche-hint" className="field-hint">
                    Sets buyer prompt phrasing &amp; entity benchmarks.
                  </span>
                  <select
                    id="target-niche"
                    name="niche"
                    className="select"
                    value={niche}
                    onChange={(e) => {
                      setNiche(e.target.value);
                      setNicheError('');
                    }}
                    aria-describedby="niche-hint"
                  >
                    {NICHE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    <option value="__custom__">Custom niche...</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="target-location">Target City / Region (Optional)</label>
                  <span id="location-hint" className="field-hint">
                    Leave blank for national or B2B software audits.
                  </span>
                  <div className="input-with-icon">
                    <MapPin size={18} className="input-icon-left" aria-hidden="true" />
                    <input
                      id="target-location"
                      name="location"
                      type="text"
                      className="input"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Austin, TX"
                      enterKeyHint="go"
                      aria-describedby="location-hint"
                    />
                  </div>
                </div>
              </div>

              {isCustomNiche && (
                <div className="field">
                  <label htmlFor="custom-niche">
                    Custom Niche Description <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={customNicheRef}
                    id="custom-niche"
                    name="customNiche"
                    type="text"
                    className="input"
                    value={customNiche}
                    onChange={(e) => {
                      setCustomNiche(e.target.value);
                      if (nicheError) setNicheError('');
                    }}
                    placeholder="e.g. Commercial Solar Installer"
                    required
                    aria-invalid={nicheError ? 'true' : 'false'}
                    aria-describedby={nicheError ? 'custom-niche-error' : undefined}
                  />
                  <div
                    id="custom-niche-error"
                    className={`error-msg ${nicheError ? 'is-visible' : ''}`}
                  >
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{nicheError}</span>
                  </div>
                </div>
              )}

              <div className="form-actions">
                <span className="form-footnote">
                  Includes ready-to-paste <code className="mono-inline">llms.txt</code> and schema
                  starter files.
                </span>
                <button type="submit" className="btn btn-primary btn-lg">
                  Run GEO Audit
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </form>

            <div className="presets-section">
              <h3 className="presets-title">Sample Client Reports (1-Click Load)</h3>
              <div className="presets-grid">
                {DEMO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="preset-btn"
                    onClick={() => handlePresetClick(preset)}
                  >
                    <span className={`pill pill-${preset.badgeTone}`}>{preset.badge}</span>
                    <span className="preset-name">{preset.label}</span>
                    <span className="preset-meta">
                      {preset.request.niche} · {preset.scoreHint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="card card-pad" aria-labelledby="whitelabel-heading">
            <div className="card-header">
              <div>
                <h2 id="whitelabel-heading" className="card-title">
                  White-Label Report Setup
                </h2>
                <p className="card-desc">
                  Applies your agency name, color, and mark to the live scorecard and PDF export.
                </p>
              </div>
            </div>

            <div className="whitelabel-preview">
              <div className="agency-logo-box" aria-hidden="true">
                {agency.logoUrl ? <img src={agency.logoUrl} alt="" /> : initials || 'NS'}
              </div>
              <div>
                <div className="whitelabel-preview-name">
                  {agency.agencyName || 'Your Agency Name'}
                </div>
                <div className="whitelabel-preview-sub">
                  {agency.preparedBy || 'Prepared by AI Search Team'}
                </div>
              </div>
            </div>

            <div className="field field-compact">
              <label htmlFor="agency-name">Agency Name</label>
              <div className="input-with-icon">
                <Building2 size={17} className="input-icon-left" aria-hidden="true" />
                <input
                  id="agency-name"
                  type="text"
                  className="input"
                  value={agency.agencyName}
                  onChange={(e) =>
                    onUpdateAgency({ ...agency, agencyName: e.target.value })
                  }
                  placeholder="Northbridge Search"
                />
              </div>
            </div>

            <div className="field field-compact">
              <label htmlFor="client-name">Prepared For (Client Name, Optional)</label>
              <input
                id="client-name"
                type="text"
                className="input"
                value={agency.clientName}
                onChange={(e) =>
                  onUpdateAgency({ ...agency, clientName: e.target.value })
                }
                placeholder="Defaults to domain brand name"
              />
            </div>

            <div className="field field-compact">
              <label htmlFor="prepared-by">Prepared By / Title</label>
              <input
                id="prepared-by"
                type="text"
                className="input"
                value={agency.preparedBy}
                onChange={(e) =>
                  onUpdateAgency({ ...agency, preparedBy: e.target.value })
                }
                placeholder="Maya Lin, Principal Strategist"
              />
            </div>

            <div className="field field-compact">
              <label htmlFor="brand-color-picker">
                <span className="label-icon-row">
                  <Palette size={15} aria-hidden="true" />
                  Report Accent Color
                </span>
              </label>
              <div className="swatch-row">
                {BRAND_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.value}
                    type="button"
                    className="swatch-btn"
                    style={{ backgroundColor: swatch.value }}
                    aria-label={`Use ${swatch.label} accent color`}
                    aria-pressed={agency.accentColor.toLowerCase() === swatch.value.toLowerCase()}
                    onClick={() =>
                      onUpdateAgency({ ...agency, accentColor: swatch.value })
                    }
                  />
                ))}
                <input
                  id="brand-color-picker"
                  type="color"
                  className="color-input-native"
                  value={agency.accentColor}
                  onChange={(e) =>
                    onUpdateAgency({ ...agency, accentColor: e.target.value })
                  }
                  aria-label="Custom hex brand color"
                />
              </div>
            </div>

            <div className="field field-last">
              <label htmlFor="agency-logo-upload">Agency Logo (Optional)</label>
              <div className="upload-row">
                <input
                  ref={fileInputRef}
                  id="agency-logo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  className="visually-hidden"
                  onChange={handleLogoUpload}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={15} aria-hidden="true" />
                  {agency.logoUrl ? 'Replace Logo' : 'Upload Logo'}
                </button>
                {agency.logoUrl && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => onUpdateAgency({ ...agency, logoUrl: '' })}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="band-paper launcher-methodology" aria-labelledby="methodology-heading">
        <div className="container">
          <div className="dark-index-head">
            <h2 id="methodology-heading" className="dark-index-title">
              What every client audit checks
            </h2>
            <p className="dark-index-sub">
              Four equal-weight signals (25% each) built around how retrieval-augmented answer
              engines pick sources to quote.
            </p>
          </div>

          <div className="methodology-grid">
            {AUDIT_PILLARS_PREVIEW.map((item) => (
              <div key={item.num} className="methodology-item">
                <div className="methodology-num">{item.num}</div>
                <h3 className="methodology-title">{item.title}</h3>
                <p className="methodology-copy">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
