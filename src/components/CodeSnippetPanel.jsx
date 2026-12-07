import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const TABS = [
  { id: 'llmsTxt', label: '/llms.txt', filename: 'llms.txt' },
  { id: 'jsonLd', label: 'JSON-LD Schema', filename: 'head-schema.html' },
  { id: 'faqRewrite', label: 'FAQ Rewrite', filename: 'faq-rewrite.md' },
];

export function CodeSnippetPanel({ snippets }) {
  const [activeTab, setActiveTab] = useState('llmsTxt');
  const [copiedTab, setCopiedTab] = useState('');

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];
  const content = snippets[currentTab.id] || '';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedTab(currentTab.id);
      setTimeout(() => setCopiedTab(''), 2000);
    } catch {
      setCopiedTab('');
    }
  }

  return (
    <section className="code-card" aria-labelledby="snippets-heading">
      <h3 id="snippets-heading" className="code-card-title">
        Starter Files for Client Dev Team
      </h3>
      <p className="code-card-desc">
        Pre-filled for this domain so your client&apos;s developer or CMS admin can ship fixes right
        away.
      </p>

      <div className="code-tabs" role="tablist" aria-label="Generated code fixes">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            className="code-tab-btn"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="code-surface">
        <div className="code-toolbar">
          <span>{currentTab.filename}</span>
          <button type="button" className="copy-btn" onClick={handleCopy}>
            {copiedTab === currentTab.id ? (
              <>
                <Check size={14} aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                Copy snippet
              </>
            )}
          </button>
        </div>
        <pre className="code-pre">
          <code>{content}</code>
        </pre>
      </div>
      <div className="visually-hidden" aria-live="polite">
        {copiedTab ? `${currentTab.filename} copied to clipboard.` : ''}
      </div>
    </section>
  );
}
