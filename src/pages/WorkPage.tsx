import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, type RoutePath } from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface WorkPageProps {
  onNavigate: (path: RoutePath, preselectPackage?: string) => void;
}

const FILTERS = ['All', 'Paid Search', 'Paid Social', 'CRO & Landing Pages'] as const;

export function WorkPage({ onNavigate }: WorkPageProps) {
  useDocumentMeta({
    title: 'Case Studies & Campaign Results — OTHMAN GROUP',
    description:
      'Explore illustrative challenge, strategy, execution, and conversion breakdowns across B2B SaaS, consumer brands, and multi-location services.',
    path: '/work',
  });

  const [selectedFilter, setSelectedFilter] = useState<(typeof FILTERS)[number]>('All');

  const filtered =
    selectedFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.discipline === selectedFilter);

  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-700">Case Study Library</p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              Challenge, strategy, execution, and commercial outcomes.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Notice: The case studies below are clearly labeled illustrative templates demonstrating
              our reporting depth. Swap in your verified client metrics and approvals prior to launch.
            </p>
          </div>

          {/* Interactive Discipline Filter */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  selectedFilter === filter
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {filtered.map((cs) => (
          <article
            key={cs.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 bg-slate-100 min-h-[260px]">
              <ResilientImage
                src={cs.image}
                alt={cs.imageAlt}
                fallbackTitle={cs.industry}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">{cs.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.timeframe}</span>
                </div>

                <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/70 rounded px-2.5 py-1 inline-block">
                  {cs.clientLabel}
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                  {cs.headlineMetric}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600 leading-relaxed pt-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-950 mb-1">The Challenge</h3>
                    <p>{cs.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-950 mb-1">The Strategy</h3>
                    <p>{cs.strategy}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-950 mb-1">Execution</h3>
                    <p>{cs.execution}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-950 mb-1">Outcome Context</h3>
                    <p>{cs.results}</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-6">
                <div className="flex flex-wrap gap-6">
                  {cs.secondaryMetrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-lg font-bold text-slate-950 tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-slate-500">{m.label}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact', cs.discipline)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  <span>Build a similar funnel</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
