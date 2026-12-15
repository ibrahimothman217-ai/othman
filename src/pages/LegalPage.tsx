import { AGENCY_INFO } from '../data/agencyData';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onOpenCookieSettings: () => void;
}

export function LegalPage({ mode, onOpenCookieSettings }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  useDocumentMeta({
    title: isPrivacy
      ? 'Privacy Policy — OTHMAN GROUP'
      : 'Terms of Service — OTHMAN GROUP',
    description: isPrivacy
      ? 'How OTHMAN GROUP collects, uses, and protects inquiry data and cookie preferences.'
      : 'Website terms of service and engagement disclaimers for OTHMAN GROUP.',
    path: isPrivacy ? '/privacy' : '/terms',
  });

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold text-blue-700">Legal Notice Template</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="text-xs text-slate-500">
            Last updated: December 2026 · Template provided for launch readiness. Have your legal
            counsel review and insert your registered corporate entity name and jurisdiction.
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">1. Information We Collect</h2>
              <p>
                When you submit our strategy call request form or subscribe to our newsletter, we
                collect the contact information you provide directly (such as your full name, work
                email address, company website, estimated monthly ad budget, and project goals).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">2. How We Use Information</h2>
              <p>
                Submitted inquiry details are used strictly to respond to your request, prepare a
                relevant marketing audit, and deliver requested communications. We do not sell or
                rent personal contact data to third-party data brokers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">
                3. Cookies, Analytics &amp; Advertising Pixels
              </h2>
              <p>
                Essential storage is used solely for security and preference persistence. Optional
                analytics (Google Analytics 4) and advertising attribution tags (Meta Pixel, Google
                Ads) remain disabled until you grant explicit consent via our Cookie Preferences
                panel.
              </p>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-xs font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4 cursor-pointer"
              >
                Update Cookie Preferences
              </button>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">4. Data Retention &amp; Rights</h2>
              <p>
                Depending on your jurisdiction (including GDPR, UK GDPR, and CCPA/CPRA), you may
                request access, correction, or deletion of your contact information at any time by
                emailing{' '}
                <a href={AGENCY_INFO.emailHref} className="text-blue-700 underline">
                  {AGENCY_INFO.email}
                </a>
                .
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">1. Acceptance of Terms</h2>
              <p>
                By accessing this website operated by {AGENCY_INFO.name} (&ldquo;Agency&rdquo;),
                you agree to these Terms of Service and applicable local laws. Replace this entity
                reference with your registered LLC or Corporation name before launch.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">
                2. Informational Estimates &amp; No Guarantee of Specific Revenue
              </h2>
              <p>
                Interactive calculators, benchmark ranges, and illustrative case study templates on
                this site are provided for planning discussion only. Paid media outcomes depend on
                offer competitiveness, market demand, sales execution, and creative iteration.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">3. Client Engagements</h2>
              <p>
                All agency services, deliverables, payment schedules, and intellectual property
                assignments are governed exclusively by a separately executed Master Services
                Agreement (MSA) and Statement of Work (SOW).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">4. Contact</h2>
              <p>
                Questions regarding these terms may be directed to{' '}
                <a href={AGENCY_INFO.emailHref} className="text-blue-700 underline">
                  {AGENCY_INFO.email}
                </a>{' '}
                or {AGENCY_INFO.address}.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
