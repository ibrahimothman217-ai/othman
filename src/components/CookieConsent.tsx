import { useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  applyConsentPlaceholders,
  getStoredConsent,
  saveConsentPreferences,
  type ConsentPreferences,
} from '../lib/analytics';

interface CookieConsentProps {
  forceOpenSignal: number;
}

export function CookieConsent({ forceOpenSignal }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(true);

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing) {
      setAnalyticsEnabled(existing.analytics);
      setAdvertisingEnabled(existing.advertising);
      applyConsentPlaceholders(existing);
    } else {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (forceOpenSignal > 0) {
      const existing = getStoredConsent();
      if (existing) {
        setAnalyticsEnabled(existing.analytics);
        setAdvertisingEnabled(existing.advertising);
      }
      setShowDetails(true);
      setVisible(true);
    }
  }, [forceOpenSignal]);

  if (!visible) return null;

  const handleSave = (prefs: Pick<ConsentPreferences, 'analytics' | 'advertising'>) => {
    saveConsentPreferences(prefs.analytics, prefs.advertising);
    setVisible(false);
    setShowDetails(false);
  };

  return (
    <aside
      aria-label="Cookie consent preferences"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-lg z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-4 text-slate-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-950">Privacy &amp; Cookie Settings</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Essential cookies keep forms secure. Optional analytics and ad pixels load only with
            your permission.
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleSave({ analytics: false, advertising: false })}
          aria-label="Dismiss with essential cookies only"
          className="text-slate-400 hover:text-slate-700 p-1 rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {showDetails && (
        <div className="mt-3 pt-3 border-t border-slate-200 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-medium text-slate-900">Essential Security &amp; Forms</p>
              <p className="text-slate-500">Always active for form submission and routing.</p>
            </div>
            <span className="font-medium text-slate-700 whitespace-nowrap">Always On</span>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="font-medium text-slate-900">Analytics (GA4 Placeholder)</p>
              <p className="text-slate-500">Helps measure page performance and conversion rates.</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="w-4 h-4 accent-blue-700 rounded"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="font-medium text-slate-900">Advertising Pixels (Meta / Google Ads)</p>
              <p className="text-slate-500">Measures ad attribution only when permitted.</p>
            </div>
            <input
              type="checkbox"
              checked={advertisingEnabled}
              onChange={(e) => setAdvertisingEnabled(e.target.checked)}
              className="w-4 h-4 accent-blue-700 rounded"
            />
          </label>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        {!showDetails ? (
          <button
            type="button"
            onClick={() => setShowDetails(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors min-h-[36px]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            Customize
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleSave({ analytics: analyticsEnabled, advertising: advertisingEnabled })}
            className="px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors min-h-[36px]"
          >
            Save Preferences
          </button>
        )}

        <button
          type="button"
          onClick={() => handleSave({ analytics: false, advertising: false })}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors min-h-[36px]"
        >
          Essential Only
        </button>

        <button
          type="button"
          onClick={() => handleSave({ analytics: true, advertising: true })}
          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[36px]"
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}
