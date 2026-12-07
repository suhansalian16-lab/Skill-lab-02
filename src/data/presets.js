export const NICHE_OPTIONS = [
  'Local Dental Clinic',
  'B2B SaaS / DevTools',
  'Boutique Law Firm',
  'Home Services & HVAC',
  'E-Commerce Brand',
  'Financial & Tax Advisory',
  'Marketing & Creative Agency',
  'Specialty Healthcare Clinic',
];

export const BRAND_SWATCHES = [
  { label: 'Terracotta', value: '#C64520' },
  { label: 'Emerald Spruce', value: '#0F6B57' },
  { label: 'Cobalt Blue', value: '#2563EB' },
  { label: 'Plum Rose', value: '#B4235A' },
  { label: 'Warm Amber', value: '#B45309' },
  { label: 'Slate Ink', value: '#334155' },
];

export const DEFAULT_AGENCY_CONFIG = {
  agencyName: 'Northbridge Search',
  preparedBy: 'Maya Lin, Principal Strategist',
  clientName: '',
  accentColor: '#C64520',
  logoUrl: '',
  contactEmail: 'maya@northbridgesearch.co',
};

export const HERO_PREVIEW_STATES = {
  before: {
    label: 'Current Site',
    score: 41,
    tone: 'fail',
    status: 'Missing AI Signals',
    bars: [
      { name: 'llms.txt & Crawl', value: 18, tone: 'fail' },
      { name: 'JSON-LD Schema', value: 34, tone: 'fail' },
      { name: 'FAQ Clarity', value: 52, tone: 'warn' },
      { name: 'Entity Density', value: 58, tone: 'warn' },
    ],
    engines: [
      { name: 'ChatGPT', state: 'Absent', tone: 'fail' },
      { name: 'Perplexity', state: 'Absent', tone: 'fail' },
      { name: 'Gemini', state: 'Mentioned #5', tone: 'warn' },
    ],
  },
  after: {
    label: 'After 30-Day Fix',
    score: 88,
    tone: 'pass',
    status: 'Citation Ready',
    bars: [
      { name: 'llms.txt & Crawl', value: 94, tone: 'pass' },
      { name: 'JSON-LD Schema', value: 90, tone: 'pass' },
      { name: 'FAQ Clarity', value: 86, tone: 'pass' },
      { name: 'Entity Density', value: 82, tone: 'pass' },
    ],
    engines: [
      { name: 'ChatGPT', state: 'Cited #1', tone: 'pass' },
      { name: 'Perplexity', state: 'Cited #2', tone: 'pass' },
      { name: 'Gemini', state: 'Cited #1', tone: 'pass' },
    ],
  },
};

export const DEMO_PRESETS = [
  {
    id: 'dental-low',
    badge: 'Low Visibility',
    badgeTone: 'fail',
    label: 'BrightSmile Dental',
    scoreHint: 'Score 43',
    request: {
      url: 'https://brightsmileaustin.com',
      niche: 'Local Dental Clinic',
      location: 'Austin, TX',
    },
    clientName: 'BrightSmile Family Dentistry',
  },
  {
    id: 'saas-mid',
    badge: 'Mixed Signals',
    badgeTone: 'warn',
    label: 'VeloFlow Cloud',
    scoreHint: 'Score 67',
    request: {
      url: 'https://veloflow.io',
      niche: 'B2B SaaS / DevTools',
      location: 'San Francisco, CA',
    },
    clientName: 'VeloFlow Inc.',
  },
  {
    id: 'tax-high',
    badge: 'Well Cited',
    badgeTone: 'pass',
    label: 'ClearLedger Advisors',
    scoreHint: 'Score 87',
    request: {
      url: 'https://clearledger.co',
      niche: 'Financial & Tax Advisory',
      location: 'Chicago, IL',
    },
    clientName: 'ClearLedger Tax LLP',
  },
];

export const AUDIT_PILLARS_PREVIEW = [
  {
    num: '01',
    title: 'llms.txt & Bot Access',
    copy: 'Checks whether GPTBot, PerplexityBot, and ClaudeBot can read a clean root manifest without JS blockers.',
  },
  {
    num: '02',
    title: 'Schema & Knowledge Graph',
    copy: 'Verifies Organization, LocalBusiness, FAQPage, and sameAs entity links inside homepage JSON-LD.',
  },
  {
    num: '03',
    title: 'Direct-Answer FAQ Clarity',
    copy: 'Measures question-led headings and 40–65 word answers that retrieval models can quote verbatim.',
  },
  {
    num: '04',
    title: 'Entity Density & Proof',
    copy: 'Counts niche-specific terms, credentials, and pricing ranges against top-cited competitors.',
  },
];
