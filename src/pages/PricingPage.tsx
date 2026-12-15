import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_PACKAGES, type RoutePath } from '../data/agencyData';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface PricingPageProps {
  onNavigate: (path: RoutePath, preselectPackage?: string) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  useDocumentMeta({
    title: 'Pricing & Retainer Packages — OTHMAN GROUP',
    description:
      'Transparent flat monthly advertising retainers with 90-day initial sprints, zero percentage-of-spend markups, and full account ownership.',
    path: '/pricing',
  });

  const [monthlySpend, setMonthlySpend] = useState(20000);
  const [cpc, setCpc] = useState(3.2);
  const [landingCvr, setLandingCvr] = useState(5.0);
  const [closeRate, setCloseRate] = useState(25);
  const [dealValue, setDealValue] = useState(4200);

  const clicks = Math.round(monthlySpend / Math.max(cpc, 0.2));
  const leads = Math.round((clicks * landingCvr) / 100);
  const customers = Math.max(0, Math.round((leads * closeRate) / 100));
  const projectedRevenue = customers * dealValue;
  const projectedRoas = monthlySpend > 0 ? (projectedRevenue / monthlySpend).toFixed(1) : '0.0';
  const projectedCpl = leads > 0 ? Math.round(monthlySpend / leads) : 0;

  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-700">Packages &amp; Engagement Model</p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              Flat monthly retainers—never percentage-of-spend markups.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Every partnership starts with a focused 90-day sprint to establish clean attribution,
              landing pages, and creative testing, then continues on flexible 30-day rolling terms.
              Rates shown are illustrative examples—confirm final scope after discovery.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-7 flex flex-col justify-between border ${
                pkg.featured
                  ? 'bg-slate-950 text-white border-slate-900'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold">{pkg.name}</h2>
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
                    / mo (example rate)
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
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
                    pkg.featured
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Unit Economics Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-blue-700 mb-1">
              Interactive Planning Tool (Illustrative Math)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Pipeline &amp; Return on Ad Spend Estimator
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Adjust your assumptions below to see how landing-page conversion rate and close rate
              impact acquisition efficiency before increasing budget.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="calc-spend">Monthly Ad Spend</label>
                  <span className="font-mono text-slate-950 tabular-nums">
                    ${monthlySpend.toLocaleString()}
                  </span>
                </div>
                <input
                  id="calc-spend"
                  type="range"
                  min={5000}
                  max={100000}
                  step={2500}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="calc-cpc">Estimated Avg. CPC</label>
                  <span className="font-mono text-slate-950 tabular-nums">${cpc.toFixed(2)}</span>
                </div>
                <input
                  id="calc-cpc"
                  type="range"
                  min={0.8}
                  max={15}
                  step={0.2}
                  value={cpc}
                  onChange={(e) => setCpc(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="calc-cvr">Landing-Page Conversion Rate</label>
                  <span className="font-mono text-slate-950 tabular-nums">
                    {landingCvr.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="calc-cvr"
                  type="range"
                  min={1.0}
                  max={12.0}
                  step={0.5}
                  value={landingCvr}
                  onChange={(e) => setLandingCvr(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="calc-close">Lead-to-Customer Close Rate</label>
                  <span className="font-mono text-slate-950 tabular-nums">{closeRate}%</span>
                </div>
                <input
                  id="calc-close"
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={closeRate}
                  onChange={(e) => setCloseRate(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="calc-ltv">Average Customer Value / Deal Size</label>
                  <span className="font-mono text-slate-950 tabular-nums">
                    ${dealValue.toLocaleString()}
                  </span>
                </div>
                <input
                  id="calc-ltv"
                  type="range"
                  min={200}
                  max={25000}
                  step={200}
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950 text-white rounded-xl p-6 space-y-5">
              <p className="text-xs font-medium text-blue-300">
                Modeled Monthly Output (Hypothetical)
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Est. Ad Clicks</p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5">
                    {clicks.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Est. Qualified Leads</p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5">
                    {leads.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Est. Cost Per Lead</p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5">
                    ${projectedCpl.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Est. Gross ROAS</p>
                  <p className="font-mono text-xl font-bold text-blue-400 tabular-nums mt-0.5">
                    {projectedRoas}x
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Projected Monthly Revenue</p>
                  <p className="font-mono text-2xl font-bold tabular-nums mt-0.5">
                    ${projectedRevenue.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', 'Growth Engine')}
                  className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white whitespace-nowrap cursor-pointer min-h-[40px]"
                >
                  Validate with Strategist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
