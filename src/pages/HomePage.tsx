import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Check,
  Phone,
  ShieldCheck,
  Layers,
  BarChart3,
} from 'lucide-react';
import {
  AGENCY_INFO,
  CASE_STUDIES,
  FAQS,
  PRICING_PACKAGES,
  SERVICES,
  TESTIMONIALS,
  type RoutePath,
} from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface HomePageProps {
  onNavigate: (path: RoutePath, preselectPackage?: string) => void;
}

type ResultChannelKey = 'all' | 'search' | 'social' | 'cro';

const RESULT_VIEWS: Record<
  ResultChannelKey,
  {
    label: string;
    context: string;
    metrics: { label: string; value: string; note: string }[];
  }
> = {
  all: {
    label: 'Full-Funnel Blended',
    context:
      'Illustrative cross-channel KPI framework tracked weekly in client revenue scorecards (replace with your verified agency averages).',
    metrics: [
      { label: 'Qualified Leads / Pipeline', value: '+85% – 140%', note: 'Example 6-mo lift target' },
      { label: 'Landing Page Conversion Rate', value: '4.5% – 7.8%', note: 'Dedicated page benchmark' },
      { label: 'Marketing Efficiency Ratio', value: '3.2x – 4.5x', note: 'Total rev / total ad spend' },
      { label: 'Attribution Match Quality', value: '95%+', note: 'Server-side CAPI & CRM sync' },
    ],
  },
  search: {
    label: 'Google Search & Display',
    context:
      'Illustrative intent-captured search benchmarks when offline CRM closed-won conversions feed Smart Bidding.',
    metrics: [
      { label: 'SQL Qualification Rate', value: '35% – 44%', note: 'From commercial keywords' },
      { label: 'Wasted Spend Eliminated', value: '22% – 38%', note: 'Via negative sculpting' },
      { label: 'Core Term Impression Share', value: '72%+', note: 'High-margin service lines' },
      { label: 'Cost per Qualified Demo', value: '-28% avg', note: 'Example 90-day improvement' },
    ],
  },
  social: {
    label: 'Paid Social & Creative',
    context:
      'Illustrative Meta & LinkedIn creative sprint benchmarks built around weekly hook-rate and hold-rate testing.',
    metrics: [
      { label: '3-Second Hook Rate', value: '34% – 46%', note: 'Video creative benchmark' },
      { label: 'Net-New Creative Assets', value: '12 – 20 / mo', note: 'Tested per sprint cycle' },
      { label: 'Retargeting Frequency Cap', value: '≤ 3.5 / wk', note: 'Prevents audience burnout' },
      { label: 'First-Order MER Target', value: '2.8x – 3.6x', note: 'Example DTC benchmark' },
    ],
  },
  cro: {
    label: 'Landing Pages & Email',
    context:
      'Illustrative post-click and lifecycle retention benchmarks designed to capture value from traffic already paid for.',
    metrics: [
      { label: 'Page Speed (LCP)', value: '< 1.2s', note: 'Mobile Core Web Vitals' },
      { label: 'Form Completion Lift', value: '+30% – 65%', note: 'Message-matched pages' },
      { label: 'Email Lifecycle Share', value: '25% – 32%', note: 'Example DTC store revenue' },
      { label: 'B2B Nurture Recovery', value: '+18%', note: 'Stalled pipeline re-engaged' },
    ],
  },
};

export function HomePage({ onNavigate }: HomePageProps) {
  useDocumentMeta({
    title: 'OTHMAN GROUP — Full-Funnel Advertising & Growth Agency',
    description:
      'Paid social, Google search advertising, creative production, landing pages, SEO, email marketing, and CRO for growth-stage brands.',
    path: '/',
  });

  const [activeChannel, setActiveChannel] = useState<ResultChannelKey>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1 & 2. HERO SECTION */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-blue-700 tracking-wide mb-4">
                {AGENCY_INFO.location} · B2B SaaS &amp; Growth Consumer Brands
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Turn ad spend into measurable pipeline, not vanity clicks.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We combine paid search, paid social creative, high-speed landing pages, SEO, and
                server-side attribution into one accountable acquisition team—so every dollar is tied
                directly to revenue.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <span>{AGENCY_INFO.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/work"
                  onClick={(e) => handleNav(e, '/work')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  {AGENCY_INFO.secondaryCta}
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                <span>100% client-owned ad accounts</span>
                <span aria-hidden="true">·</span>
                <span>90-day initial sprint, then month-to-month</span>
                <span aria-hidden="true">·</span>
                <span>Weekly revenue-tied reporting</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 flex-1 min-h-[300px] lg:min-h-[420px]">
                <ResilientImage
                  src={AGENCY_INFO.images.heroStudio}
                  alt="OTHMAN GROUP strategy and media planning team collaborating inside a glass-walled studio"
                  fallbackTitle="OTHMAN GROUP Strategy Studio"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-6 text-white">
                  <p className="text-xs text-slate-300">
                    Integrated Media, Creative &amp; Conversion Pod
                  </p>
                  <p className="text-sm font-medium mt-1">
                    One senior team managing channel strategy, ad production, landing pages, and
                    CRM attribution together.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width commitment strip below hero split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
            <div>
              <p className="font-mono text-2xl font-medium text-slate-950 tabular-nums">7</p>
              <p className="text-xs text-slate-600 mt-1">Integrated acquisition &amp; retention disciplines</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-950 tabular-nums">14 days</p>
              <p className="text-xs text-slate-600 mt-1">Tracking audit &amp; launch readiness target</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-950 tabular-nums">100%</p>
              <p className="text-xs text-slate-600 mt-1">Account, pixel, and creative asset ownership</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-950 tabular-nums">Weekly</p>
              <p className="text-xs text-slate-600 mt-1">Tuesday executive scorecard &amp; test plan</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUST SECTION */}
      <section className="bg-slate-50 border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-950">
                Supported Platforms &amp; Client Showcase Slots
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Notice: Example client logo placeholders and unverified certification slots are
                marked below for replacement with your verified partner badges.
              </p>
            </div>
            <p className="text-xs text-slate-600">
              Platform expertise: Google Ads · Meta Business · LinkedIn Ads · GA4 · Klaviyo · HubSpot
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              'Example Partner Slot 01',
              'Example Partner Slot 02',
              'Example Partner Slot 03',
              'Example Partner Slot 04',
              'Example Partner Slot 05',
            ].map((slot) => (
              <div
                key={slot}
                className="bg-white border border-slate-200 rounded-lg px-4 py-3.5 text-center"
              >
                <p className="text-xs font-medium text-slate-700">{slot}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Replace with verified client logo</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-950">No Percentage-of-Spend Bias</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Flat retainers mean we recommend scaling spend only when your contribution margin
                  and payback period support it.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-950">Senior Strategists on Every Account</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Your media buyer, creative strategist, and CRO lead join your weekly calls—never
                  handed off to junior coordinators.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BarChart3 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-950">CRM-Verified Attribution</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  We reconcile ad platform claims against Salesforce, HubSpot, or Shopify backend
                  net revenue every single week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">Full-Funnel Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
                Seven connected disciplines built to acquire and convert demand.
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>Inspect all service deliverables</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => {
              const isWide = index === 0 || index === 6;
              return (
                <article
                  key={service.id}
                  className={`bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-slate-300 transition-colors ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-xs font-medium text-blue-700">
                        {service.number}.
                      </span>
                      <span className="text-xs text-slate-500">{service.primaryMetrics[0]}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-950">{service.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">{service.cadence}</span>
                    <a
                      href={`/services#${service.id}`}
                      onClick={(e) => handleNav(e, '/services')}
                      className="text-xs font-semibold text-slate-900 hover:text-blue-700 whitespace-nowrap shrink-0"
                    >
                      Details &rarr;
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. RESULTS SECTION */}
      <section className="bg-slate-950 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-400 mb-2">
                Measurement &amp; Outcome Framework
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white headline-balance">
                Every campaign is scored on leads, conversion rate, revenue, and payback.
              </h2>
            </div>

            {/* Interactive Channel Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Channel benchmark view"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
            >
              {(Object.keys(RESULT_VIEWS) as ResultChannelKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeChannel === key}
                  onClick={() => setActiveChannel(key)}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeChannel === key
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {RESULT_VIEWS[key].label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-slate-300 max-w-3xl mb-8">
            {RESULT_VIEWS[activeChannel].context}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RESULT_VIEWS[activeChannel].metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-2"
              >
                <p className="text-xs text-slate-400">{metric.label}</p>
                <p className="font-mono text-3xl font-medium text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs text-blue-300">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CASE STUDIES SECTION */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">
                Illustrative Case Study Templates
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
                How strategy, creative, and conversion engineering compound together.
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Each scenario below is clearly labeled as an illustrative template showing structure
                and metrics to replace with your verified client results.
              </p>
            </div>
            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>View full case study breakdowns</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={cs.image}
                    alt={cs.imageAlt}
                    fallbackTitle={cs.industry}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-blue-700">{cs.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.timeframe}</span>
                    </div>
                    <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/70 rounded-md px-2.5 py-1 inline-block">
                      {cs.clientLabel}
                    </p>
                    <h3 className="text-xl font-bold text-slate-950">{cs.headlineMetric}</h3>

                    <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed pt-1">
                      <p>
                        <strong className="text-slate-900">Challenge:</strong> {cs.challenge}
                      </p>
                      <p>
                        <strong className="text-slate-900">Strategy:</strong> {cs.strategy}
                      </p>
                      <p>
                        <strong className="text-slate-900">Execution:</strong> {cs.execution}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-2">
                    {cs.secondaryMetrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THREE-STEP WORKING PROCESS */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-blue-700 mb-2">How We Work</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
              From broken tracking to compounding growth in three structured steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t-2 border-slate-950 pt-6 space-y-3">
              <p className="font-mono text-xs text-blue-700">01 · Days 1 to 14</p>
              <h3 className="text-xl font-bold text-slate-950">Audit &amp; Attribution Setup</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We audit historical ad spend, verify GA4 and server-side Conversions API accuracy,
                connect CRM revenue stages, and map high-intent keyword and creative gaps.
              </p>
            </div>

            <div className="border-t-2 border-slate-950 pt-6 space-y-3">
              <p className="font-mono text-xs text-blue-700">02 · Days 15 to 30</p>
              <h3 className="text-xl font-bold text-slate-950">Creative &amp; Funnel Launch</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We ship message-matched landing pages, clean campaign structures across Search and
                Social, and initial creative batches built directly from customer objections.
              </p>
            </div>

            <div className="border-t-2 border-slate-950 pt-6 space-y-3">
              <p className="font-mono text-xs text-blue-700">03 · Days 31 to 90+</p>
              <h3 className="text-xl font-bold text-slate-950">Weekly Testing &amp; Scaling</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every Tuesday you receive a concise memo detailing what spent, what converted to
                pipeline, what failed, and which creative or CRO tests ship next.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-blue-700 mb-2">
              Client Proof Structure (Example Slots)
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
              Clear reporting and measurable commercial impact.
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              These three cards demonstrate the before/change/outcome format. Replace with verified
              client quotes and signed approvals before publishing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200/70 rounded px-2 py-0.5 inline-block">
                    Example Quote Slot · Replace Before Launch
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">“{item.quote}”</p>
                </div>

                <footer className="pt-4 border-t border-slate-100 space-y-1">
                  <p className="text-sm font-semibold text-slate-950">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.company}</p>
                  <p className="text-xs font-medium text-blue-700 pt-1">{item.outcomeSummary}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PRICING PREVIEW SECTION */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">Transparent Packages</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
                Flat monthly retainers aligned with your growth stage.
              </h2>
            </div>
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>Compare packages &amp; ROI calculator</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border ${
                  pkg.featured
                    ? 'bg-slate-950 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-900 border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    {pkg.featured && (
                      <span className="text-xs font-medium text-blue-300">Most Popular</span>
                    )}
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      pkg.featured ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {pkg.audience}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-bold tabular-nums">
                      {pkg.priceMonthly}
                    </span>
                    <span
                      className={`text-xs ${
                        pkg.featured ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      / month (example rate)
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      pkg.featured ? 'text-blue-300' : 'text-blue-700'
                    }`}
                  >
                    {pkg.adSpendRange}
                  </p>

                  <p
                    className={`text-sm mt-4 leading-relaxed ${
                      pkg.featured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-blue-400' : 'text-blue-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={pkg.featured ? 'text-slate-200' : 'text-slate-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/20">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', pkg.name)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
                      pkg.featured
                        ? 'bg-blue-600 hover:bg-blue-500 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold text-blue-700 mb-2">Common Questions</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 headline-balance">
              Clear answers on contracts, ownership, and timelines.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl overflow-hidden">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-base font-semibold text-slate-950">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FINAL CALL-TO-ACTION SECTION */}
      <section className="bg-slate-950 text-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight headline-balance">
            Ready to eliminate wasted ad spend and scale qualified pipeline?
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Book a 30-minute strategy call. We will review your current ad accounts, tracking
            health, and landing-page conversion leaks—and give you a concrete 90-day roadmap
            whether we work together or not.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white transition-colors min-h-[46px]"
            >
              <span>{AGENCY_INFO.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={AGENCY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-medium text-slate-200 transition-colors min-h-[46px]"
            >
              <Phone className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span className="tabular-nums">Call {AGENCY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
