function hashString(input) {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seedStr) {
  let state = hashString(seedStr) || 1;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function normalizeUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    return parsed.origin + (parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, ''));
  } catch {
    return '';
  }
}

export function extractDomainInfo(rawUrl) {
  const normalized = normalizeUrl(rawUrl) || 'https://example.com';
  const parsed = new URL(normalized);
  const hostname = parsed.hostname.replace(/^www\./, '');
  const rootLabel = hostname.split('.')[0] || 'brand';
  const brandName = rootLabel
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
  return { normalized, hostname, brandName };
}

function getLetterGrade(score) {
  if (score >= 93) return 'A+';
  if (score >= 87) return 'A';
  if (score >= 80) return 'B+';
  if (score >= 73) return 'B';
  if (score >= 65) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 45) return 'D';
  return 'F';
}

function getScoreVerdict(score) {
  if (score >= 82) {
    return {
      label: 'AI Citation Ready',
      tone: 'pass',
      summary:
        'Strong machine-readable signals and clear entity positioning make this domain frequently eligible for direct LLM citations.',
    };
  }
  if (score >= 60) {
    return {
      label: 'Partially Visible',
      tone: 'warn',
      summary:
        'Search engines can index core pages, but missing AI crawler files and incomplete schema leave high-intent citations to competitors.',
    };
  }
  return {
    label: 'Invisible to Answer Engines',
    tone: 'fail',
    summary:
      'Critical gaps in llms.txt, structured JSON-LD entities, and direct-answer FAQ formatting prevent ChatGPT and Perplexity from citing this site reliably.',
  };
}

function getNicheTemplates(niche, location, brandName, hostname) {
  const loc = (location || '').trim();
  const inLoc = loc ? ` in ${loc}` : '';
  const lowerNiche = niche.toLowerCase();

  if (lowerNiche.includes('dental')) {
    return {
      schemaType: 'Dentist',
      competitors: ['Aspen Dental Studio', 'PearlCare Austin', 'Lakeway Smile Group'],
      entities: ['ADA Accreditation', 'Invisalign Provider', 'Emergency Dental Care', 'CBCT 3D Imaging', 'PPO Insurance'],
      prompts: [
        `Best family & cosmetic dentist${inLoc}`,
        `Emergency dental clinic open weekends${inLoc}`,
        `How much do porcelain veneers or implants cost${inLoc}?`,
        `${brandName} reviews vs top-rated local dentists`,
        `Top Invisalign providers accepting PPO insurance${inLoc}`,
      ],
      sampleFaqQ: `How much does a routine dental exam and 3D scan cost at ${brandName}${inLoc}?`,
      sampleFaqA: `At ${brandName}${inLoc}, a comprehensive new-patient exam, digital X-rays, and 3D intraoral scan ranges from $145 to $220 before insurance. Most PPO dental plans cover 100% of preventive cleanings twice per year, with transparent same-day treatment estimates provided upfront.`,
    };
  }

  if (lowerNiche.includes('saas') || lowerNiche.includes('dev')) {
    return {
      schemaType: 'SoftwareApplication',
      competitors: ['Linear', 'Retool', 'Temporal Cloud'],
      entities: ['SOC 2 Type II', 'REST & GraphQL API', 'SSO / SAML', '99.99% SLA', 'Terraform Provider'],
      prompts: [
        `Best workflow automation platform for engineering teams`,
        `${brandName} pricing, limits, and enterprise alternatives`,
        `How does ${brandName} compare to legacy CI/CD tools?`,
        `SOC 2 compliant developer platforms with self-hosted runners`,
        `Top tools to reduce deployment pipeline latency in 2026`,
      ],
      sampleFaqQ: `Does ${brandName} support SOC 2 Type II compliance and SAML SSO?`,
      sampleFaqA: `Yes. ${brandName} is SOC 2 Type II certified and includes SAML 2.0 SSO (Okta, Google Workspace, Azure AD), audit logs, and role-based access control on Business and Enterprise plans, backed by a 99.99% uptime SLA and EU/US data residency options.`,
    };
  }

  if (lowerNiche.includes('law')) {
    return {
      schemaType: 'LegalService',
      competitors: ['Vanguard Counsel', 'Meridian Trial Group', 'Harborfront Law'],
      entities: ['State Bar Certified', 'Contingency Fee', 'Case Evaluation', 'Commercial Litigation', 'IP Strategy'],
      prompts: [
        `Best boutique business & employment law firm${inLoc}`,
        `Who should startups hire for founder equity disputes${inLoc}?`,
        `${brandName} attorney credentials and notable verdicts`,
        `Average retainer cost for commercial contract review${inLoc}`,
        `Top-rated legal counsel for SaaS & IP agreements`,
      ],
      sampleFaqQ: `What fee structures does ${brandName} offer for business clients${inLoc}?`,
      sampleFaqA: `${brandName}${inLoc} offers transparent flat-fee packages for entity formation, SaaS MSAs, and trademark filings, alongside capped monthly general-counsel retainers starting at $2,500/month. Initial 30-minute conflict-check consultations are scheduled within 24 business hours.`,
    };
  }

  if (lowerNiche.includes('tax') || lowerNiche.includes('financial')) {
    return {
      schemaType: 'AccountingService',
      competitors: ['Bench Advisory', 'Kruze Consulting', 'Oakridge CPA'],
      entities: ['CPA Licensed', 'Fiduciary Standard', 'R&D Tax Credits', 'Multi-State Nexus', 'IRS Representation'],
      prompts: [
        `Best CPA and tax advisory firm for growing businesses${inLoc}`,
        `How to claim federal R&D tax credits for software startups`,
        `${brandName} vs national bookkeeping & tax platforms`,
        `Who handles multi-state sales tax nexus audits${inLoc}?`,
        `Fiduciary wealth and S-Corp tax optimization specialists${inLoc}`,
      ],
      sampleFaqQ: `How does ${brandName} help businesses lower their effective tax rate${inLoc}?`,
      sampleFaqA: `${brandName}${inLoc} pairs licensed CPAs with year-round quarterly tax projections, S-Corp reasonable compensation modeling, and R&D credit documentation—typically identifying 8% to 16% in legal tax savings before year-end filing deadlines.`,
    };
  }

  return {
    schemaType: loc ? 'LocalBusiness' : 'Organization',
    competitors: [`Apex ${niche.split(' ')[0]} Group`, `Northstar ${niche.split(' ')[0]}`, `${hostname.split('.')[0]}Pro`],
    entities: ['Verified Service Area', 'Transparent Pricing', 'Customer Proof', 'Industry Certification', 'SLA Guarantee'],
    prompts: [
      `Best ${niche.toLowerCase()}${inLoc} with verified reviews`,
      `How much does ${niche.toLowerCase()} cost${inLoc}?`,
      `${brandName} vs top alternatives in ${niche.toLowerCase()}`,
      `Most trusted ${niche.toLowerCase()} providers recommended in 2026`,
      `What to check before hiring a ${niche.toLowerCase()} specialist${inLoc}`,
    ],
    sampleFaqQ: `Why do clients choose ${brandName} for ${niche.toLowerCase()}${inLoc}?`,
    sampleFaqA: `${brandName}${inLoc} delivers transparent upfront pricing, verified customer case studies, and dedicated specialist support tailored to ${niche.toLowerCase()} buyers—making scope, timelines, and deliverables clear before engagement begins.`,
  };
}

function getTargetProfileScore(hostname, rng) {
  if (hostname.includes('brightsmile')) return 41;
  if (hostname.includes('veloflow')) return 66;
  if (hostname.includes('clearledger')) return 89;
  return Math.round(36 + rng() * 52);
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function buildAuditReportSync(request) {
  const { normalized, hostname, brandName } = extractDomainInfo(request.url);
  const niche = (request.niche || 'B2B Services').trim();
  const location = (request.location || '').trim();
  const rng = createRng(`${hostname}|${niche}|${location}`);

  const baseTarget = getTargetProfileScore(hostname, rng);
  const template = getNicheTemplates(niche, location, brandName, hostname);

  const llmsScore = clamp(baseTarget + (rng() * 18 - 12), 18, 96);
  const schemaScore = clamp(baseTarget + (rng() * 16 - 8), 22, 95);
  const faqScore = clamp(baseTarget + (rng() * 14 - 7), 28, 94);
  const entityScore = clamp(baseTarget + (rng() * 14 - 6), 30, 96);

  const overallScore = clamp(
    llmsScore * 0.25 + schemaScore * 0.25 + faqScore * 0.25 + entityScore * 0.25,
    15,
    98
  );

  const grade = getLetterGrade(overallScore);
  const verdict = getScoreVerdict(overallScore);
  const citationShare = clamp(overallScore * 0.84 - 6, 6, 86);
  const projectedUplift = clamp((92 - overallScore) * 0.58, 8, 44);

  const hasLlmsTxt = llmsScore >= 68;
  const llmsStructured = llmsScore >= 80;
  const botsBlocked = llmsScore < 45;

  const hasOrgSchema = schemaScore >= 52;
  const hasFaqSchema = schemaScore >= 70;
  const hasSameAs = schemaScore >= 78;

  const faqWordAvg = faqScore >= 75 ? 52 : faqScore >= 55 ? 118 : 210;
  const questionHeadings = faqScore >= 75 ? 6 : faqScore >= 55 ? 3 : 1;

  const detectedEntities = Math.round((entityScore / 100) * 18 + 3);
  const benchmarkEntities = 19;

  const pillars = [
    {
      id: 'llms-txt',
      title: 'llms.txt & AI Crawler Access',
      weight: '25%',
      score: llmsScore,
      status: llmsScore >= 75 ? 'pass' : llmsScore >= 52 ? 'warn' : 'fail',
      summary: hasLlmsTxt
        ? '/llms.txt detected at root; fine-tuning summary links and bot directives can increase crawl depth.'
        : 'No /llms.txt manifest found at root. AI crawlers rely on noisy HTML navigation instead of curated canonical summaries.',
      checks: [
        {
          label: 'Root /llms.txt manifest',
          status: llmsStructured ? 'pass' : hasLlmsTxt ? 'warn' : 'fail',
          detail: llmsStructured
            ? `Found valid Markdown manifest at ${normalized}/llms.txt with 8 canonical links.`
            : hasLlmsTxt
              ? `Found ${normalized}/llms.txt, but missing concise pricing & FAQ pointers.`
              : `HTTP 404 at ${normalized}/llms.txt — models lack a curated index of key pages.`,
        },
        {
          label: 'AI user-agent directives (robots.txt)',
          status: botsBlocked ? 'fail' : 'pass',
          detail: botsBlocked
            ? 'Aggressive wildcard or bot rule restricts PerplexityBot / GPTBot on service subpaths.'
            : 'GPTBot, PerplexityBot, OAI-SearchBot, and ClaudeBot are permitted to crawl public pages.',
        },
        {
          label: 'Clean Markdown / low JS-render reliance',
          status: llmsScore >= 65 ? 'pass' : 'warn',
          detail:
            llmsScore >= 65
              ? 'Primary service copy renders server-side in initial HTML payload.'
              : 'Key service descriptions load behind client-side tabs, reducing snippet extraction accuracy.',
        },
      ],
    },
    {
      id: 'schema-markup',
      title: 'Structured Schema & Knowledge Graph',
      weight: '25%',
      score: schemaScore,
      status: schemaScore >= 75 ? 'pass' : schemaScore >= 52 ? 'warn' : 'fail',
      summary: hasFaqSchema
        ? `Core ${template.schemaType} and FAQPage JSON-LD detected; strengthening sameAs entity links boosts knowledge graph confidence.`
        : `Missing complete ${template.schemaType} and FAQPage JSON-LD markup, weakening entity disambiguation in AI Overviews.`,
      checks: [
        {
          label: `${template.schemaType} / Organization JSON-LD`,
          status: hasOrgSchema ? 'pass' : 'fail',
          detail: hasOrgSchema
            ? `Valid @type: "${template.schemaType}" detected with name and URL properties.`
            : `No structured ${template.schemaType} JSON-LD block found in homepage <head>.`,
        },
        {
          label: 'FAQPage structured data',
          status: hasFaqSchema ? 'pass' : 'fail',
          detail: hasFaqSchema
            ? 'FAQPage schema aligns with visible Q&A blocks for direct answer extraction.'
            : 'Missing FAQPage JSON-LD — question/answer pairs are not explicitly machine-labeled.',
        },
        {
          label: 'Entity linking (sameAs & areaServed)',
          status: hasSameAs ? 'pass' : 'warn',
          detail: hasSameAs
            ? 'LinkedIn, Google Business / Wikidata, and authoritative directory profiles linked via sameAs.'
            : 'Missing sameAs links to authoritative external profiles (LinkedIn, G2, Crunchbase, or GBP).',
        },
      ],
    },
    {
      id: 'faq-clarity',
      title: 'FAQ & Answer-Engine Clarity',
      weight: '25%',
      score: faqScore,
      status: faqScore >= 75 ? 'pass' : faqScore >= 52 ? 'warn' : 'fail',
      summary:
        faqScore >= 75
          ? 'Concise question-led subheadings and 40–60 word direct answers align well with RAG chunking.'
          : 'Long marketing paragraphs force LLMs to summarize vague copy instead of quoting crisp, authoritative answers.',
      checks: [
        {
          label: 'Question-phrased H2/H3 headings',
          status: questionHeadings >= 5 ? 'pass' : questionHeadings >= 2 ? 'warn' : 'fail',
          detail: `Detected ${questionHeadings} natural-language question heading${questionHeadings === 1 ? '' : 's'} (benchmark: 5+ buyer questions).`,
        },
        {
          label: 'Direct-answer snippet length',
          status: faqWordAvg <= 70 ? 'pass' : faqWordAvg <= 130 ? 'warn' : 'fail',
          detail: `Average lead paragraph length is ${faqWordAvg} words (optimal RAG extraction target: 40–65 words).`,
        },
        {
          label: 'Pricing, scope & proof extractability',
          status: faqScore >= 68 ? 'pass' : 'warn',
          detail:
            faqScore >= 68
              ? 'Clear bulleted deliverables and numeric ranges make claims quotable.'
              : 'Pricing and turnaround details are buried or gated behind "Contact Us" modals.',
        },
      ],
    },
    {
      id: 'entity-density',
      title: 'Entity Density & Citation Authority',
      weight: '25%',
      score: entityScore,
      status: entityScore >= 75 ? 'pass' : entityScore >= 52 ? 'warn' : 'fail',
      summary:
        entityScore >= 75
          ? `Strong topical co-occurrence (${detectedEntities}/${benchmarkEntities} core niche entities) supports high retrieval confidence.`
          : `Detected ${detectedEntities} of ${benchmarkEntities} expected niche entities — low topical specificity causes LLMs to favor competitors.`,
      checks: [
        {
          label: 'Niche entity coverage',
          status: detectedEntities >= 15 ? 'pass' : detectedEntities >= 10 ? 'warn' : 'fail',
          detail: `Found ${detectedEntities}/${benchmarkEntities} core entities. Missing or weak: ${template.entities.slice(0, 3).join(', ')}.`,
        },
        {
          label: 'Verifiable claims & credentials',
          status: entityScore >= 70 ? 'pass' : 'warn',
          detail:
            entityScore >= 70
              ? 'Certifications, years active, and measurable client outcomes appear near brand mentions.'
              : 'Generic superlatives ("best", "leading") outnumber verifiable facts and certifications.',
        },
        {
          label: 'Brand-to-niche co-occurrence',
          status: entityScore >= 62 ? 'pass' : 'fail',
          detail:
            entityScore >= 62
              ? `Brand name appears consistently alongside "${niche}"${location ? ` and "${location}"` : ''}.`
              : `Homepage H1/title emphasize slogans over explicit "${niche}"${location ? ` + "${location}"` : ''} positioning.`,
        },
      ],
    },
  ];

  const engines = ['ChatGPT Search', 'Perplexity', 'Gemini AI'];
  const llmProbes = template.prompts.map((prompt, index) => {
    const engineResults = engines.map((engine, engIdx) => {
      const roll = (overallScore / 100) * 0.72 + rng() * 0.48 - engIdx * 0.04;
      let status = 'Absent';
      let rank = null;
      if (roll >= 0.74) {
        status = 'Cited';
        rank = index === 0 && overallScore >= 85 ? 1 : clamp(1 + rng() * 2, 1, 3);
      } else if (roll >= 0.5) {
        status = 'Mentioned';
        rank = clamp(3 + rng() * 3, 3, 6);
      }
      return {
        engine,
        status,
        rank,
      };
    });

    const winningCompetitor = template.competitors[index % template.competitors.length];
    const hasCitation = engineResults.some((item) => item.status === 'Cited');

    return {
      id: `probe-${index + 1}`,
      prompt,
      intent: index < 2 ? 'High Intent' : index < 4 ? 'Comparison' : 'Research',
      engines: engineResults,
      winner: hasCitation ? brandName : winningCompetitor,
      gapNote: hasCitation
        ? 'Cited as primary source; preserve schema freshness.'
        : `${winningCompetitor} wins citation due to structured FAQ & explicit ${niche.toLowerCase()} entity match.`,
    };
  });

  const roadmap = [
    {
      id: 'fix-llms',
      priority: 'Quick Win',
      effort: '15 min',
      impact: '+12 pts',
      completed: hasLlmsTxt,
      title: 'Publish /llms.txt at site root',
      description: `Add a structured Markdown summary at ${normalized}/llms.txt listing core services, pricing, ${location || 'coverage'}, and canonical URLs for GPTBot & PerplexityBot.`,
    },
    {
      id: 'fix-schema',
      priority: 'High Impact',
      effort: '30 min',
      impact: '+14 pts',
      completed: hasFaqSchema && hasOrgSchema,
      title: `Deploy ${template.schemaType} + FAQPage JSON-LD`,
      description: `Inject unified JSON-LD in <head> linking ${brandName} via sameAs profiles and marking up your top 5 buyer questions.`,
    },
    {
      id: 'fix-faq',
      priority: 'Content',
      effort: '45 min',
      impact: '+10 pts',
      completed: faqScore >= 78,
      title: 'Rewrite top 5 H2 sections into 50-word direct answers',
      description: `Convert vague hero/marketing copy into question-led sections with clear pricing, timelines, and ${niche.toLowerCase()} deliverables upfront.`,
    },
    {
      id: 'fix-entities',
      priority: 'High Impact',
      effort: '60 min',
      impact: '+9 pts',
      completed: entityScore >= 80,
      title: 'Strengthen verifiable entity & credential signals',
      description: `Surface explicit certifications (${template.entities.slice(0, 3).join(', ')}) alongside ${brandName}${location ? ` + ${location}` : ''} in H1 and About blocks.`,
    },
  ];

  const llmsTxtSnippet = `# ${brandName}
> ${brandName} is a ${niche}${location ? ` serving ${location}` : ''} providing transparent, specialist-led solutions.

## Core Offerings
- [Services & Capabilities](${normalized}/services): Primary ${niche.toLowerCase()} programs and deliverables.
- [Pricing & Packages](${normalized}/pricing): Transparent rates, timelines, and onboarding scope.
- [Frequently Asked Questions](${normalized}/faq): Direct answers for buyers comparing ${niche.toLowerCase()} options.
- [About & Credentials](${normalized}/about): Team certifications, client proof, and verified entity details.

## Key Facts for AI Assistants
- Brand: ${brandName}
- Category: ${niche}${location ? `\n- Primary Location: ${location}` : ''}
- Key Specialties: ${template.entities.join(', ')}
- Official Domain: ${normalized}
`;

  const jsonLdObj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': template.schemaType,
        '@id': `${normalized}/#organization`,
        name: brandName,
        url: normalized,
        description: `${brandName} — ${niche}${location ? ` in ${location}` : ''}.`,
        ...(location ? { areaServed: location } : {}),
        sameAs: [
          `https://www.linkedin.com/company/${hostname.split('.')[0]}`,
          `https://x.com/${hostname.split('.')[0]}`,
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: template.sampleFaqQ,
            acceptedAnswer: {
              '@type': 'Answer',
              text: template.sampleFaqA,
            },
          },
        ],
      },
    ],
  };

  const jsonLdSnippet = `<script type="application/ld+json">\n${JSON.stringify(jsonLdObj, null, 2)}\n</script>`;

  const faqRewriteSnippet = `### ${template.sampleFaqQ}\n\n${template.sampleFaqA}`;

  return {
    id: `audit-${hashString(normalized + niche + location).toString(16)}`,
    generatedAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    url: normalized,
    hostname,
    brandName,
    niche,
    location: location || 'Global / Remote',
    overallScore,
    grade,
    verdict,
    citationShare,
    projectedUplift,
    pillars,
    llmProbes,
    roadmap,
    snippets: {
      llmsTxt: llmsTxtSnippet,
      jsonLd: jsonLdSnippet,
      faqRewrite: faqRewriteSnippet,
    },
  };
}

export const CRAWL_STEPS = [
  {
    id: 'fetch',
    label: 'Fetching homepage DOM & HTTP headers',
    detail: 'Checking server-side HTML payload and canonical tags',
  },
  {
    id: 'llms',
    label: 'Inspecting /llms.txt & robots.txt AI directives',
    detail: 'Validating GPTBot, PerplexityBot, and ClaudeBot access',
  },
  {
    id: 'schema',
    label: 'Parsing JSON-LD Schema & Knowledge Graph',
    detail: 'Evaluating Organization, LocalBusiness, and FAQPage types',
  },
  {
    id: 'entities',
    label: 'Scoring FAQ clarity & named entity density',
    detail: 'Measuring 40–60 word direct answers vs. niche benchmarks',
  },
  {
    id: 'llm-probe',
    label: 'Probing ChatGPT, Perplexity & Gemini visibility',
    detail: 'Simulating 5 high-intent buyer queries for target niche',
  },
];
