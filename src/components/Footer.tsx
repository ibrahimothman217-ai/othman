import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { AGENCY_INFO, type RoutePath } from '../data/agencyData';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onNavigate, onOpenCookieSettings }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Enter a valid work email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not subscribe right now.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Subscribed to our monthly growth teardown.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block font-display text-xl font-bold tracking-tight text-white"
            >
              {AGENCY_INFO.name}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Performance creative, paid media, SEO, and landing-page conversion systems built for
              measurable pipeline growth.
            </p>
            <div className="space-y-2.5 pt-2 text-sm">
              <a
                href={AGENCY_INFO.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{AGENCY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={AGENCY_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{AGENCY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{AGENCY_INFO.address}</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Note: Sample contact details shown as template placeholders—replace before launch.
            </p>
          </div>

          {/* Column 2: Agency Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">Agency</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/work" onClick={(e) => handleNav(e, '/work')} className="hover:text-white transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="/pricing" onClick={(e) => handleNav(e, '/pricing')} className="hover:text-white transition-colors">
                  Pricing &amp; Packages
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-white transition-colors">
                  Book a Strategy Call
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Core Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/services#paid-social" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors">
                  Paid Social Advertising
                </a>
              </li>
              <li>
                <a href="/services#google-ads" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors">
                  Google Search &amp; Display
                </a>
              </li>
              <li>
                <a href="/services#creative-strategy" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors">
                  Creative Strategy &amp; Production
                </a>
              </li>
              <li>
                <a href="/services#landing-pages" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors">
                  Landing-Page Design
                </a>
              </li>
              <li>
                <a href="/services#seo" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors">
                  SEO, Email &amp; CRO Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Monthly Growth Memo</h2>
            <p className="text-sm text-slate-400">
              One practical breakdown per month on ad creative, attribution, and conversion testing.
            </p>
            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5 pt-1">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Work email address
              </label>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 min-h-[42px]"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-600 disabled:opacity-60 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {status === 'success' && (
                <p role="status" className="flex items-start gap-2 text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="flex items-start gap-2 text-xs text-rose-400">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-400">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                X / Twitter <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {AGENCY_INFO.name}. Example agency template — replace legal entity before launch.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </a>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
