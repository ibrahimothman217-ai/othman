export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'othman_group_consent_preferences_v1';

let initializedScripts = {
  ga4: false,
  metaPixel: false,
  googleAds: false,
};

export function getStoredConsent(): ConsentPreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.advertising !== 'boolean') {
      return null;
    }
    return {
      essential: true,
      analytics: parsed.analytics,
      advertising: parsed.advertising,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsentPreferences(analytics: boolean, advertising: boolean): ConsentPreferences {
  const prefs: ConsentPreferences = {
    essential: true,
    analytics,
    advertising,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  applyConsentPlaceholders(prefs);
  return prefs;
}

/**
 * Consent-gated analytics and advertising pixel initialization placeholders.
 * Replace environment variables (VITE_GA_MEASUREMENT_ID, VITE_META_PIXEL_ID,
 * VITE_GOOGLE_ADS_ID) in your deployment environment before going live.
 */
export function applyConsentPlaceholders(prefs: ConsentPreferences): void {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();
  const googleAdsId = import.meta.env.VITE_GOOGLE_ADS_ID?.trim();

  if (prefs.analytics && gaId && !initializedScripts.ga4) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
    initializedScripts.ga4 = true;
  }

  if (prefs.advertising && googleAdsId && !initializedScripts.googleAds) {
    const adsScript = document.createElement('script');
    adsScript.async = true;
    adsScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAdsId)}`;
    document.head.appendChild(adsScript);
    initializedScripts.googleAds = true;
  }

  if (prefs.advertising && metaPixelId && !initializedScripts.metaPixel) {
    // Meta Pixel bootstrap placeholder — fires only when VITE_META_PIXEL_ID is configured
    // and user explicitly grants advertising cookie consent.
    initializedScripts.metaPixel = true;
  }
}

export function trackConversionEvent(eventName: string, payload?: Record<string, string>): void {
  const prefs = getStoredConsent();
  if (!prefs || (!prefs.analytics && !prefs.advertising)) return;

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };

  if (prefs.analytics && typeof w.gtag === 'function') {
    w.gtag('event', eventName, payload || {});
  }
  if (prefs.advertising && typeof w.fbq === 'function') {
    w.fbq('trackCustom', eventName, payload || {});
  }
}
