import { ArrowRight } from 'lucide-react';
import { AGENCY_INFO, type RoutePath } from '../data/agencyData';
import { ResilientImage } from '../components/ResilientImage';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface AboutPageProps {
  onNavigate: (path: RoutePath, preselectPackage?: string) => void;
}

const TEAM_SLOTS = [
  {
    role: 'Managing Partner · Paid Media Strategy',
    name: 'Leadership Slot 01 (Replace with Founder Bio)',
    bio: 'Leads media allocation, Google/Meta/LinkedIn account architecture, and weekly client executive memos.',
  },
  {
    role: 'Creative Director · Ad Production',
    name: 'Leadership Slot 02 (Replace with Creative Lead)',
    bio: 'Oversees buyer research, UGC/studio video scripting, static comparison systems, and creative win-rate testing.',
  },
  {
    role: 'Head of Conversion & Analytics',
    name: 'Leadership Slot 03 (Replace with CRO Lead)',
    bio: 'Owns landing-page UX, Core Web Vitals speed, GA4/server-side tracking, and monthly A/B testing sprints.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  useDocumentMeta({
    title: 'About Us — OTHMAN GROUP',
    description:
      'Meet the senior performance media, creative strategy, and conversion optimization team behind OTHMAN GROUP.',
    path: '/about',
  });

  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold text-blue-700">About {AGENCY_INFO.name}</p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              Built to end the gap between ad clicks and actual revenue.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Most agencies separate media buying, ad creative, and landing-page engineering into
              different departments—or outsource them to uncoordinated freelancers. We operate
              senior cross-functional pods so every ad hook, keyword bid, and landing-page headline
              pulls in the same commercial direction.
            </p>
            <p className="text-sm text-slate-500">
              Headquartered in Chicago, partnering remotely with growth-stage teams across North
              America.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
              <ResilientImage
                src={AGENCY_INFO.images.creativeProduction}
                alt="Creative director and producer reviewing storyboard layouts on a commercial production set"
                fallbackTitle="Creative Production & Strategy Pod"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-8">
          Operating Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <p className="font-mono text-xs text-blue-700">01.</p>
            <h3 className="text-lg font-bold text-slate-950">Commercial Truth Over Platform Spin</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              If an ad platform claims a 6x return while your CRM shows flat pipeline, we trust your
              CRM and fix attribution immediately.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <p className="font-mono text-xs text-blue-700">02.</p>
            <h3 className="text-lg font-bold text-slate-950">Radical Account Ownership</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every campaign, pixel, audience list, and creative file lives inside your company’s
              billing and ownership structure from day one.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <p className="font-mono text-xs text-blue-700">03.</p>
            <h3 className="text-lg font-bold text-slate-950">Speed of Learning</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Creative and conversion tests ship on weekly cycles. We cut underperforming hypotheses
              fast and reinvest behind proven winners.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team Slots */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Senior Pod Structure
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Replace these three role slots with your real partner headshots, names, and LinkedIn
              profiles before going live.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_SLOTS.map((member) => (
              <div
                key={member.role}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <p className="text-xs font-semibold text-blue-700">{member.role}</p>
                <h3 className="text-base font-bold text-slate-950">{member.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Want to meet the team directly?</h2>
          <p className="text-sm text-slate-600 mt-1">
            You will speak directly with the strategists who execute your campaigns.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-sm font-semibold text-white cursor-pointer whitespace-nowrap min-h-[44px]"
        >
          <span>{AGENCY_INFO.primaryCta}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
