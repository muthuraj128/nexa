import { useState, useEffect, useCallback } from 'react';
import { Header, type RouteKey } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { SERVICES, type ServiceItem } from './data/nexa';

interface ParsedRoute {
  route: RouteKey;
  slug?: string;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const parts = raw.split('/').filter(Boolean);

  if (parts[0] === 'services' && parts[1]) {
    return { route: 'service-detail', slug: parts[1] };
  }
  if (parts[0] === 'services') return { route: 'services' };
  if (parts[0] === 'about') return { route: 'about' };
  if (parts[0] === 'careers') return { route: 'careers' };
  return { route: 'home' };
}

export default function App() {
  const [parsed, setParsed] = useState<ParsedRoute>(() => parseHash());
  const [prefilledService, setPrefilledService] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setParsed(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((nextRoute: RouteKey, sectionId?: string) => {
    const nextHash =
      nextRoute === 'home'
        ? '#/'
        : nextRoute === 'service-detail'
          ? '#/services'
          : `#/${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setParsed({ route: nextRoute === 'service-detail' ? 'services' : nextRoute });

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const handleOpenService = useCallback((service: ServiceItem) => {
    const nextHash = `#/services/${service.slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setParsed({ route: 'service-detail', slug: service.slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleSelectServiceBySlug = useCallback(
    (slug: string) => {
      const found = SERVICES.find((s) => s.slug === slug);
      if (found) handleOpenService(found);
    },
    [handleOpenService],
  );

  const handleRequestQuote = useCallback(
    (serviceTitle: string) => {
      setPrefilledService(serviceTitle);
      handleNavigate('home', 'contact');
    },
    [handleNavigate],
  );

  const activeService =
    parsed.route === 'service-detail' && parsed.slug
      ? SERVICES.find((s) => s.slug === parsed.slug) || SERVICES[0]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0C2925]">
      <Header route={parsed.route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {parsed.route === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectService={handleOpenService}
            prefilledService={prefilledService}
          />
        )}
        {parsed.route === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectService={handleOpenService}
          />
        )}
        {parsed.route === 'service-detail' && activeService && (
          <ServiceDetailPage
            service={activeService}
            onNavigate={handleNavigate}
            onSelectService={handleOpenService}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {parsed.route === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {parsed.route === 'careers' && (
          <CareersPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectService={handleSelectServiceBySlug}
      />

      <WhatsAppFab />
    </div>
  );
}
