import { useEffect, useState } from 'react';
import type { RoutePath } from './data/agencyData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/services',
  '/work',
  '/pricing',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
];

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_PATHS.includes(clean as RoutePath) ? (clean as RoutePath) : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedPackage, setPreselectedPackage] = useState<string>('');
  const [cookieOpenSignal, setCookieOpenSignal] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: RoutePath, preselect?: string) => {
    if (preselect) {
      setPreselectedPackage(preselect);
    }
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/work':
        return <WorkPage onNavigate={navigate} />;
      case '/pricing':
        return <PricingPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage defaultPackage={preselectedPackage} />;
      case '/privacy':
        return (
          <LegalPage
            mode="privacy"
            onOpenCookieSettings={() => setCookieOpenSignal((n) => n + 1)}
          />
        );
      case '/terms':
        return (
          <LegalPage
            mode="terms"
            onOpenCookieSettings={() => setCookieOpenSignal((n) => n + 1)}
          />
        );
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-700 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar currentPath={currentPath} onNavigate={(path) => navigate(path)} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer
        onNavigate={(path) => navigate(path)}
        onOpenCookieSettings={() => setCookieOpenSignal((n) => n + 1)}
      />

      <CookieConsent forceOpenSignal={cookieOpenSignal} />
    </div>
  );
}
