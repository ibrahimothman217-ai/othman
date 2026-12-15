export type RoutePath =
  | '/'
  | '/services'
  | '/work'
  | '/pricing'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms';

export const AGENCY_INFO = {
  name: 'OTHMAN GROUP',
  assumptionNote:
    'Example location, contact details, and illustrative benchmarks are shown so you can preview the full structure. Replace labeled slots with your verified company details before launch.',
  tagline: 'Full-Funnel Paid Media, Creative & Conversion Engineering',
  location: 'Chicago, IL · Serving North America',
  address: '215 W Superior St, Suite 400, Chicago, IL 60654',
  phoneDisplay: '+1 (312) 555-0194',
  phoneHref: 'tel:+13125550194',
  email: 'hello@othmangroup.example',
  emailHref: 'mailto:hello@othmangroup.example',
  hours: 'Monday–Friday, 8:30 AM – 6:00 PM CT',
  primaryCta: 'Book a Strategy Call',
  secondaryCta: 'Explore Case Studies',
  images: {
    heroStudio: '/src/assets/images/hero_agency_studio_1797377177943.jpg',
    caseStudySaas: '/src/assets/images/case_study_saas_1797377177896.jpg',
    caseStudyCommerce: '/src/assets/images/case_study_commerce_1797377179236.jpg',
    creativeProduction: '/src/assets/images/creative_production_set_1797377178518.jpg',
  },
};

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  outcomeHeadline: string;
  description: string;
  bestFor: string;
  deliverables: string[];
  primaryMetrics: string[];
  cadence: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 'paid-social',
    number: '01',
    title: 'Paid Social Media Advertising',
    shortSummary:
      'Prospecting and retargeting systems across Meta, LinkedIn, and TikTok engineered around qualified pipeline, not vanity clicks.',
    outcomeHeadline: 'Turn social feeds into predictable customer acquisition.',
    description:
      'We structure paid social accounts around clear funnel stages: problem-aware creative testing, high-intent retargeting, and automated exclusion logic so budget never wastes on existing customers or low-fit clicks.',
    bestFor: 'B2B SaaS demand capture on LinkedIn and high-margin consumer brands scaling on Meta & TikTok.',
    deliverables: [
      'Full account architecture audit and pixel/CAPI signal verification',
      'Weekly creative hook, format, and audience cohort testing',
      'LinkedIn ABM targeting by job title, seniority, and company headcount',
      'Daily pacing guardrails and blended CAC monitoring',
    ],
    primaryMetrics: ['Cost per Qualified Lead (CPQL)', 'Blended CAC', 'Merit-based ROAS'],
    cadence: 'Weekly bid & creative optimization + bi-weekly strategy syncs',
  },
  {
    id: 'google-ads',
    number: '02',
    title: 'Google Search & Display Advertising',
    shortSummary:
      'High-intent Search, Shopping, Performance Max, and YouTube campaigns that capture buyers actively searching for your solution.',
    outcomeHeadline: 'Capture active buying demand at the exact moment of search.',
    description:
      'Instead of broad keyword bloat, we isolate high-intent commercial search terms, deploy rigorous negative keyword sculpting, and feed offline CRM conversion values back into Google bidding algorithms.',
    bestFor: 'Service brands, multi-location operators, and B2B teams with measurable search volume.',
    deliverables: [
      'Intent-segmented Search & Shopping campaign architecture',
      'Offline conversion import (GCLID to CRM closed-won revenue)',
      'Custom Display & YouTube remarketing sequences for multi-touch deals',
      'Competitor conquesting and brand protection guardrails',
    ],
    primaryMetrics: ['Pipeline-Attributed Cost per Acquisition', 'Impression Share on Core Terms', 'SQL Conversion Rate'],
    cadence: 'Twice-weekly search term mining + monthly margin review',
  },
  {
    id: 'creative-strategy',
    number: '03',
    title: 'Creative Strategy & Ad Production',
    shortSummary:
      'Research-backed ad concepts, founder/UGC video scripts, static comparison frames, and modular motion variants.',
    outcomeHeadline: 'Stop ad fatigue with creative built directly from buyer objections.',
    description:
      'Creative is the primary targeting lever in modern ad platforms. We mine sales call transcripts, customer reviews, and competitor gaps to script and produce ads designed to earn attention in the first three seconds.',
    bestFor: 'Brands spending $10k+/month that hit CPA walls when reusing the same 2–3 static ads.',
    deliverables: [
      'Customer voice-of-market mining and messaging angle matrix',
      'Short-form video storyboards, UGC creator briefs, and post-production',
      'High-contrast static ad templates (comparison, proof, objection-handling)',
      'Structured hook-rate and hold-rate creative scorecards',
    ],
    primaryMetrics: ['3-Second Thumbstop Rate', 'Click-Through Rate (Outbound)', 'Creative Win Rate'],
    cadence: 'Monthly creative sprint delivering 8–16 net-new testable assets',
  },
  {
    id: 'landing-pages',
    number: '04',
    title: 'Landing-Page Design',
    shortSummary:
      'Dedicated conversion pages engineered for ad message-match, sub-second load speed, and friction-free lead capture.',
    outcomeHeadline: 'Fix the post-click leak before spending another dollar on ads.',
    description:
      'Sending paid traffic to a generic homepage kills conversion efficiency. We design, write, and build fast, focused landing pages that mirror the exact promise of your ad and guide visitors toward a single action.',
    bestFor: 'Teams seeing healthy ad click-through rates but underperforming form or checkout conversion.',
    deliverables: [
      'Message-matched wireframes, conversion copywriting, and responsive UI',
      'Above-the-fold value proposition, proof adjacency, and streamlined forms',
      'Technical speed optimization targeting Core Web Vitals compliance',
      'Post-launch A/B headline, offer, and layout split testing',
    ],
    primaryMetrics: ['Landing Page Conversion Rate', 'Bounce Rate by Ad Group', 'Form Completion Drop-Off'],
    cadence: '2-week turnaround per flagship page + ongoing A/B iterations',
  },
  {
    id: 'seo',
    number: '05',
    title: 'Search Engine Optimization',
    shortSummary:
      'Technical site architecture, commercial-intent landing hubs, and authority building that compounds non-paid pipeline.',
    outcomeHeadline: 'Build compounding organic acquisition that lowers paid dependency.',
    description:
      'We focus on bottom-of-funnel commercial keywords, comparison pages, and clean technical crawlability—not empty blog volume—so organic search contributes directly to qualified pipeline.',
    bestFor: 'B2B and regional service businesses looking to cut blended acquisition cost over 6–12 months.',
    deliverables: [
      'Technical crawl audit, schema markup, internal linking, and Core Web Vitals fixes',
      'Bottom-of-funnel keyword map (use-case, alternative, and service pages)',
      'Editorial content briefs written with subject-matter input',
      'Digital PR and authoritative backlink outreach',
    ],
    primaryMetrics: ['Non-Branded Organic Conversions', 'Commercial Keyword Top-3 Rankings', 'Organic Pipeline Share'],
    cadence: 'Monthly technical & content sprint with rank-to-revenue reporting',
  },
  {
    id: 'email-marketing',
    number: '06',
    title: 'Email Marketing',
    shortSummary:
      'Automated lifecycle flows, lead nurture sequences, and segmented retention campaigns that monetize every acquired contact.',
    outcomeHeadline: 'Turn one-time visitors and stalled leads into repeat revenue.',
    description:
      'Paid media gets expensive when every sale requires a fresh click. We build behavioral email automations in HubSpot, Klaviyo, or Customer.io that follow up automatically based on buyer intent and lifecycle stage.',
    bestFor: 'E-commerce brands expanding repeat purchase rate and B2B teams nurturing 30–90 day sales cycles.',
    deliverables: [
      'Welcome, abandoned-intent, post-purchase, and win-back automation flows',
      'CRM segmentation and deliverability/DMARC authentication hygiene',
      'Plain-text founder sequences and cleanly designed campaign newsletters',
      'Subject-line, send-time, and offer incrementality testing',
    ],
    primaryMetrics: ['Attributed Email Revenue Share', 'Lead-to-Booked-Call Rate', 'Unsubscribe & Spam Guardrails'],
    cadence: 'Automated flow maintenance + 2–4 targeted campaigns monthly',
  },
  {
    id: 'analytics-cro',
    number: '07',
    title: 'Analytics, Reporting & Conversion Optimization',
    shortSummary:
      'Server-side tracking, GA4 event governance, executive revenue dashboards, and hypothesis-driven CRO sprints.',
    outcomeHeadline: 'Know which dollars produced actual profit—with zero spreadsheet guesswork.',
    description:
      'Browser privacy changes break default ad pixels. We implement server-side tracking, connect ad spend to CRM revenue, and run structured conversion experiments every month.',
    bestFor: 'Leadership teams tired of conflicting platform dashboards between Meta, Google Ads, and CRM.',
    deliverables: [
      'GA4, Google Tag Manager, and Meta Conversions API (server-side) setup',
      'Unified weekly executive scorecard linking spend, MER, CAC, and pipeline',
      'Heatmap, session recording, and funnel drop-off diagnostics',
      'Prioritized quarterly CRO testing roadmap',
    ],
    primaryMetrics: ['Tracking Match Quality', 'Marketing Efficiency Ratio (MER)', 'Checkout/Form Conversion Lift'],
    cadence: 'Always-on live dashboard + weekly Tuesday performance memo',
  },
];

export interface CaseStudy {
  id: string;
  isExample: true;
  clientLabel: string;
  industry: string;
  discipline: 'Paid Search' | 'Paid Social' | 'CRO & Landing Pages' | 'Full-Funnel';
  timeframe: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  secondaryMetrics: { label: string; value: string }[];
  challenge: string;
  strategy: string;
  execution: string;
  results: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'example-b2b-saas',
    isExample: true,
    clientLabel: 'Illustrative Case Study 01 · Example B2B Logistics SaaS',
    industry: 'B2B Logistics Software (Series A)',
    discipline: 'Paid Search',
    timeframe: 'Example 6-Month Engagement Template',
    image: '/src/assets/images/case_study_saas_1797377177896.jpg',
    imageAlt: 'Workstation displaying B2B analytics pipeline metrics in a bright studio',
    headlineMetric: '+142% Qualified Demo Pipeline (Example)',
    secondaryMetrics: [
      { label: 'Example CPL Change', value: '-34%' },
      { label: 'Example SQL Rate', value: '38%' },
      { label: 'Example Payback Window', value: '4.5 mo' },
    ],
    challenge:
      'Example scenario: A B2B fleet software team was spending $28,000/month on broad-match Google keywords and sending traffic to a generic product homepage, resulting in low demo-to-SQL qualification.',
    strategy:
      'Isolated commercial intent terms by fleet size, connected Salesforce offline conversions to Google bidding, and paired LinkedIn retargeting with role-specific ROI calculators.',
    execution:
      'Rebuilt 4 intent-focused search campaigns, launched 3 comparison landing pages with 3-field demo forms, and implemented GCLID pass-through within 21 days.',
    results:
      'Illustrative benchmark outcome showing how offline conversion feedback and dedicated landing pages shift budget toward enterprise-ready buyers. Replace with your verified client results before publishing.',
  },
  {
    id: 'example-dtc-botanical',
    isExample: true,
    clientLabel: 'Illustrative Case Study 02 · Example Consumer Skincare Brand',
    industry: 'Direct-to-Consumer Personal Care',
    discipline: 'Paid Social',
    timeframe: 'Example 90-Day Creative Sprint Template',
    image: '/src/assets/images/case_study_commerce_1797377179236.jpg',
    imageAlt: 'Minimalist skincare and home fragrance bottles arranged on travertine stone',
    headlineMetric: '3.4x Blended MER Target (Example)',
    secondaryMetrics: [
      { label: 'Example First-Order CPA', value: '-26%' },
      { label: 'Example Creative Variants', value: '24 tested' },
      { label: 'Example Email Revenue Share', value: '29%' },
    ],
    challenge:
      'Example scenario: Rising Meta CPMs and creative fatigue stalled monthly revenue growth while post-purchase retention relied on ad-hoc discount blasts.',
    strategy:
      'Shifted from studio glamour shots to problem-agitate-solve UGC scripts, ingredient comparison statics, and a 4-part Klaviyo replenishment flow.',
    execution:
      'Produced 24 modular creative hooks across 3 buyer personas, rebuilt the flagship bundle landing page, and configured server-side Meta CAPI.',
    results:
      'Illustrative template demonstrating full-funnel creative testing paired with lifecycle email capture. Replace with verified store metrics prior to launch.',
  },
  {
    id: 'example-regional-services',
    isExample: true,
    clientLabel: 'Illustrative Case Study 03 · Example Multi-Location Healthcare Group',
    industry: 'Multi-Location Specialty Clinics',
    discipline: 'CRO & Landing Pages',
    timeframe: 'Example 120-Day Funnel Overhaul Template',
    image: '/src/assets/images/creative_production_set_1797377178518.jpg',
    imageAlt: 'Creative director and strategist reviewing campaign print layouts on studio set',
    headlineMetric: '+68% Booked Consultations (Example)',
    secondaryMetrics: [
      { label: 'Example Page CVR', value: '4.1% → 7.4%' },
      { label: 'Example Call Answer Match', value: '100% tracked' },
      { label: 'Example Load Speed', value: '0.9s LCP' },
    ],
    challenge:
      'Example scenario: Twelve regional clinics ran separate ad agencies with inconsistent location pages, slow mobile forms, and no call-tracking attribution.',
    strategy:
      'Unified paid search and local SEO under localized landing-page templates with instant click-to-call tracking and insurance pre-check clarity.',
    execution:
      'Deployed 12 location-specific high-speed pages, standardized Google Business Profile UTM governance, and added dynamic call attribution.',
    results:
      'Illustrative regional growth scenario demonstrating how page speed and localized trust signals lift booked appointments. Replace with verified client data.',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  audience: string;
  priceMonthly: string;
  adSpendRange: string;
  featured?: boolean;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    audience: 'Single-channel growth & tracking clarity',
    priceMonthly: '$3,500',
    adSpendRange: 'Recommended spend: $5k–$15k / mo',
    summary:
      'Built for businesses establishing a disciplined paid search or paid social channel with clean attribution.',
    deliverables: [
      'Management of 1 core ad channel (Google Ads or Meta/LinkedIn)',
      'GA4, GTM, and server-side conversion tracking setup',
      '1 custom high-converting landing page per quarter',
      '4 static or motion ad variations refreshed monthly',
      'Live executive dashboard + bi-weekly strategy calls',
    ],
    ctaLabel: 'Select Foundation',
  },
  {
    id: 'growth-engine',
    name: 'Growth Engine',
    audience: 'Multi-channel acquisition & creative testing',
    priceMonthly: '$6,500',
    adSpendRange: 'Recommended spend: $15k–$50k / mo',
    featured: true,
    summary:
      'Our core full-funnel retainer combining paid search, paid social, creative production, and conversion optimization.',
    deliverables: [
      'Google Search/Display + Meta or LinkedIn Paid Social management',
      '10–12 custom ad creatives (video edits + statics) per month',
      'Dedicated landing-page design & continuous A/B split testing',
      'Lifecycle email automation setup & monthly campaign tuning',
      'Weekly Tuesday performance memo + dedicated Slack channel',
    ],
    ctaLabel: 'Select Growth Engine',
  },
  {
    id: 'full-funnel-scale',
    name: 'Full-Funnel Scale',
    audience: 'Omnichannel media, SEO, and custom CRO',
    priceMonthly: '$11,000',
    adSpendRange: 'Recommended spend: $50k+ / mo',
    summary:
      'A senior embedded growth pod covering paid media, commercial SEO, creative studio sprints, and CRM revenue attribution.',
    deliverables: [
      'Full omnichannel paid media (Search, YouTube, Meta, LinkedIn, TikTok)',
      'Commercial SEO roadmap (4 technical/BOFU deliverables monthly)',
      '16–20 creative assets monthly including UGC scripting & direction',
      'Full CRM attribution integration (HubSpot / Salesforce / Klaviyo)',
      'Weekly executive revenue reviews & custom CRO sprints',
    ],
    ctaLabel: 'Select Scale Pod',
  },
];

export interface TestimonialItem {
  id: string;
  isExample: true;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcomeSummary: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    isExample: true,
    quote:
      'Before working together, our Google Ads agency reported clicks while our sales team complained about lead quality. Rebuilding our landing pages and connecting CRM closed-won tracking changed how we forecast revenue.',
    name: 'Example Client — VP of Marketing',
    role: 'VP of Marketing (Example Slot)',
    company: 'B2B SaaS Company · Replace with Verified Client',
    outcomeSummary: 'Example outcome: Faster SQL feedback loop & cleaner CAC reporting',
  },
  {
    id: 't2',
    isExample: true,
    quote:
      'Having creative strategy and media buying in the same weekly sprint meant bad hooks were cut within days and winning angles got new variations before fatigue hit.',
    name: 'Example Client — Founder & CEO',
    role: 'Founder (Example Slot)',
    company: 'Consumer Brand · Replace with Verified Client',
    outcomeSummary: 'Example outcome: Consistent creative testing cadence',
  },
  {
    id: 't3',
    isExample: true,
    quote:
      'Their reporting memo is two minutes to read every Tuesday morning—what spent, what converted, what failed, and what ships next. No fluff.',
    name: 'Example Client — Head of Growth',
    role: 'Head of Growth (Example Slot)',
    company: 'Multi-Location Services · Replace with Verified Client',
    outcomeSummary: 'Example outcome: Unified attribution across 12 locations',
  },
];

export const FAQS = [
  {
    question: 'Do you require long-term annual lock-in contracts?',
    answer:
      'No. Every engagement starts with a 90-day initial sprint—long enough to fix tracking, launch tested creative, and collect statistically meaningful conversion data—followed by flexible 30-day rolling terms.',
  },
  {
    question: 'Who owns the ad accounts, landing pages, and creative assets?',
    answer:
      'You do, 100%. We build inside your own Google Ads, Meta Business Manager, GA4, and landing-page accounts. You retain full ownership of all historical pixel data, copy, and exported creative files from day one.',
  },
  {
    question: 'What minimum monthly ad budget do you recommend?',
    answer:
      'We typically partner with brands investing at least $5,000/month in direct media spend (or $15,000+/month for multi-channel retainers) so algorithms have enough conversion volume to optimize efficiently.',
  },
  {
    question: 'How quickly will we see measurable results?',
    answer:
      'Weeks 1–2 focus on server-side tracking, CRM integration, and landing-page readiness. Paid campaigns launch in Week 3, with meaningful cost-per-acquisition trends emerging between Days 30 and 60, and compounding creative/SEO gains in Days 60–90.',
  },
  {
    question: 'Do you charge a percentage of ad spend?',
    answer:
      'Our core packages use transparent flat monthly retainers aligned to scope and channel complexity—so we never have an incentive to push higher ad spend unless your unit economics justify scaling.',
  },
  {
    question: 'Can you work alongside our internal marketing or sales team?',
    answer:
      'Yes. Most clients have an internal marketing lead, designer, or RevOps manager. We plug directly into your Slack, HubSpot/Salesforce, and weekly standups as an execution pod rather than a siloed vendor.',
  },
];
