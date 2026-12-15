import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type RoutePath } from '../data/agencyData';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface ServicesPageProps {
  onNavigate: (path: RoutePath, preselectPackage?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  useDocumentMeta({
    title: 'Advertising & Growth Services — OTHMAN GROUP',
    description:
      'Paid social, Google search advertising, creative production, landing-page design, SEO, email marketing, and conversion analytics.',
    path: '/services',
  });

  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-slate-50">
      {/* Page Hero */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-blue-700">Services &amp; Deliverables</p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              Seven connected growth systems built for measurable pipeline.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Disconnected vendors create finger-pointing between ad buyers, creative studios, and
              web developers. Every discipline below runs inside one coordinated weekly sprint.
            </p>
          </div>

          {/* Quick Jump Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="px-3.5 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed 7 Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-blue-700">{service.number}.</span>
                  <span>{service.cadence}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  {service.title}
                </h2>
                <p className="text-base font-medium text-slate-900">{service.outcomeHeadline}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-slate-900">Best suited for:</p>
                  <p className="text-sm text-slate-600 mt-1">{service.bestFor}</p>
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-slate-950 mb-3">
                    Core Deliverables Included
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-900 mb-2">
                    Primary KPIs Tracked Weekly
                  </p>
                  <p className="text-xs text-slate-600">
                    {service.primaryMetrics.join(' · ')}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', service.title)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-xs font-semibold text-white transition-colors cursor-pointer min-h-[40px]"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom Conversion Strip */}
      <section className="bg-slate-950 text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold">Not sure which channel mix fits your budget?</h2>
            <p className="text-sm text-slate-300 mt-1">
              We review your unit economics and recommend the 1–2 channels with the fastest payback.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
