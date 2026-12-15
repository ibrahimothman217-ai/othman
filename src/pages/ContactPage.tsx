import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import { ContactFormCard } from '../components/ContactFormCard';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface ContactPageProps {
  defaultPackage?: string;
}

export function ContactPage({ defaultPackage }: ContactPageProps) {
  useDocumentMeta({
    title: 'Book a Strategy Call — OTHMAN GROUP',
    description:
      'Request an ad account, landing-page, and attribution audit. Speak directly with a senior performance strategist within one business day.',
    path: '/contact',
  });

  return (
    <div className="bg-slate-50 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Expectations & Direct Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-blue-700">Start a Conversation</p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 headline-balance leading-[1.1]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                Book your 30-minute growth &amp; attribution audit.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Tell us where you are spending today and what revenue milestone matters most over
                the next 90 days. A senior strategist—not a scripted SDR—will review your funnel
                before our call.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-slate-950">What happens next</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Response within 1 business day with direct calendar slots.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pre-call audit of your current landing pages, tracking, and ad library.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Clear 90-day scope recommendation and transparent flat retainer quote.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <h2 className="text-sm font-semibold text-slate-950">Direct Contact Details</h2>
              <a
                href={AGENCY_INFO.phoneHref}
                className="flex items-center gap-3 text-slate-700 hover:text-blue-700 transition-colors w-fit py-1"
              >
                <Phone className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span className="tabular-nums font-medium">{AGENCY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={AGENCY_INFO.emailHref}
                className="flex items-center gap-3 text-slate-700 hover:text-blue-700 transition-colors w-fit py-1"
              >
                <Mail className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span className="font-medium">{AGENCY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-3 text-slate-600 py-1">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{AGENCY_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3 text-slate-600 py-1">
                <Clock className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{AGENCY_INFO.hours}</span>
              </div>
              <p className="text-xs text-slate-500 pt-1">
                Note: Sample phone, email, and office address are template placeholders—update with
                your verified agency details before launch.
              </p>
            </div>
          </div>

          {/* Right Column: Validated Lead Form */}
          <div className="lg:col-span-7">
            <ContactFormCard defaultPackage={defaultPackage} />
          </div>
        </div>
      </div>
    </div>
  );
}
