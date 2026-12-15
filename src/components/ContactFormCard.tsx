import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { trackConversionEvent } from '../lib/analytics';

interface ContactFormCardProps {
  defaultPackage?: string;
  compact?: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  goal?: string;
}

export function ContactFormCard({ defaultPackage = '', compact = false }: ContactFormCardProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('$15,000 – $35,000 / mo');
  const [service, setService] = useState(defaultPackage || 'Full-Funnel Growth');
  const [goal, setGoal] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot anti-spam field

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Enter a valid work email address.';
    }
    if (company.trim().length < 2) next.company = 'Enter your company or website.';
    if (!budget) next.budget = 'Select your monthly ad budget range.';
    if (goal.trim().length < 10) next.goal = 'Share at least a brief sentence on your goal.';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    setErrors(clientErrors);
    setServerError('');

    if (Object.keys(clientErrors).length > 0) {
      setSubmitState('error');
      return;
    }

    setSubmitState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          budget,
          service,
          goal: goal.trim(),
          websiteUrl,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || 'Could not submit your request. Please try again.');
        setSubmitState('error');
        return;
      }

      setReferenceId(data.referenceId || 'NP-RECEIVED');
      setSubmitState('success');
      trackConversionEvent('generate_lead', { service, budget });
    } catch {
      setServerError('Network error while submitting. Please call or email us directly.');
      setSubmitState('error');
    }
  };

  if (submitState === 'success') {
    return (
      <div
        role="status"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4"
      >
        <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>Strategy Call Request Received</span>
        </div>
        <h3 className="text-xl font-bold text-slate-950">
          Thank you, {name}. We will reply within one business day.
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          A senior strategist is reviewing your current funnel and ad channel context before reaching
          out to <span className="font-medium text-slate-900">{email}</span> with scheduling times.
        </p>
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Reference ID: <strong className="font-mono text-slate-900">{referenceId}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setSubmitState('idle');
              setGoal('');
              setErrors({});
            }}
            className="text-blue-700 hover:text-blue-800 font-medium underline underline-offset-4"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="text-xl font-bold text-slate-950">Request Your Strategy Audit</h3>
        <p className="text-sm text-slate-600 mt-1">
          Share five quick details—no multi-page questionnaires.
        </p>
      </div>

      {/* Honeypot anti-spam field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteUrl">Leave this field empty</label>
        <input
          id="websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="lead-name" className="block text-sm font-medium text-slate-900 mb-1.5">
            Full Name
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            placeholder="Jordan Alvarez"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 min-h-[44px] ${
              errors.name ? 'border-rose-500' : 'border-slate-300 focus:border-blue-700'
            }`}
          />
          {errors.name && (
            <p className="text-xs text-rose-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="lead-email" className="block text-sm font-medium text-slate-900 mb-1.5">
            Work Email
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            placeholder="jordan@company.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 min-h-[44px] ${
              errors.email ? 'border-rose-500' : 'border-slate-300 focus:border-blue-700'
            }`}
          />
          {errors.email && (
            <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-company" className="block text-sm font-medium text-slate-900 mb-1.5">
            Company or Website
          </label>
          <input
            id="lead-company"
            type="text"
            required
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
            }}
            aria-invalid={Boolean(errors.company)}
            placeholder="acmecompany.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 min-h-[44px] ${
              errors.company ? 'border-rose-500' : 'border-slate-300 focus:border-blue-700'
            }`}
          />
          {errors.company && (
            <p className="text-xs text-rose-600 mt-1">{errors.company}</p>
          )}
        </div>

        <div>
          <label htmlFor="lead-budget" className="block text-sm font-medium text-slate-900 mb-1.5">
            Monthly Ad Spend
          </label>
          <select
            id="lead-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-950 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 min-h-[44px]"
          >
            <option value="$5,000 – $15,000 / mo">$5,000 – $15,000 / mo</option>
            <option value="$15,000 – $35,000 / mo">$15,000 – $35,000 / mo</option>
            <option value="$35,000 – $75,000 / mo">$35,000 – $75,000 / mo</option>
            <option value="$75,000+ / mo">$75,000+ / mo</option>
            <option value="Launching first paid campaigns">Launching first paid campaigns</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="lead-service" className="block text-sm font-medium text-slate-900 mb-1.5">
          Primary Focus
        </label>
        <select
          id="lead-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-950 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 min-h-[44px]"
        >
          <option value="Full-Funnel Growth">Full-Funnel Growth (Media + Creative + CRO)</option>
          <option value="Paid Social Advertising">Paid Social Media Advertising</option>
          <option value="Google Search & Display">Google Search &amp; Display Advertising</option>
          <option value="Creative Strategy & Production">Creative Strategy &amp; Ad Production</option>
          <option value="Landing-Page Design & CRO">Landing-Page Design &amp; Analytics</option>
          <option value="SEO & Email Retention">SEO &amp; Email Marketing</option>
        </select>
      </div>

      <div>
        <label htmlFor="lead-goal" className="block text-sm font-medium text-slate-900 mb-1.5">
          What outcome matters most in the next 90 days?
        </label>
        <textarea
          id="lead-goal"
          rows={3}
          required
          value={goal}
          onChange={(e) => {
            setGoal(e.target.value);
            if (errors.goal) setErrors((p) => ({ ...p, goal: undefined }));
          }}
          aria-invalid={Boolean(errors.goal)}
          placeholder="Example: Lower our Google Ads cost per qualified demo while scaling LinkedIn pipeline."
          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
            errors.goal ? 'border-rose-500' : 'border-slate-300 focus:border-blue-700'
          }`}
        />
        {errors.goal && <p className="text-xs text-rose-600 mt-1">{errors.goal}</p>}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-sm font-semibold text-white transition-colors min-h-[46px] cursor-pointer"
      >
        <span>{submitState === 'submitting' ? 'Sending Request...' : 'Book My Strategy Call'}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <p className="text-xs text-slate-500 text-center">
        No obligation. Your details remain confidential and are never shared with third-party brokers.
      </p>
    </form>
  );
}
