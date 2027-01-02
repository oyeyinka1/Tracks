import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { InfoModals } from './components/InfoModals';
import { LandingHero } from './components/LandingHero';
import { LandingSections } from './components/LandingSections';
import { Navbar, type AppView } from './components/Navbar';
import { PLACES, type Place } from './data/graph';
import { FEATURED_HERO_ROUTE } from './data/routes';
import type { ReportContext } from './types/reports';

const AppShell = lazy(() =>
  import('./components/AppShell').then((module) => ({ default: module.AppShell }))
);
const DirectionsView = lazy(() =>
  import('./components/DirectionsView').then((module) => ({
    default: module.DirectionsView,
  }))
);

const VALID_VIEWS: AppView[] = ['landing', 'map', 'find', 'directions', 'lecturers', 'help'];
const PLACE_IDS = new Set(PLACES.map((place) => place.id));

interface ParsedLocation {
  view: AppView;
  fromId: string;
  toId: string;
}

function parseLocation(): ParsedLocation {
  if (typeof window === 'undefined') {
    return {
      view: 'landing',
      fromId: FEATURED_HERO_ROUTE.fromId,
      toId: FEATURED_HERO_ROUTE.toId,
    };
  }

  const raw = window.location.hash.replace(/^#\/?/, '');
  const [path, queryString = ''] = raw.split('?');
  const view = VALID_VIEWS.includes(path as AppView) ? (path as AppView) : 'landing';
  const params = new URLSearchParams(queryString);
  const from = params.get('from');
  const to = params.get('to');

  return {
    view,
    fromId: from && PLACE_IDS.has(from) ? from : FEATURED_HERO_ROUTE.fromId,
    toId: to && PLACE_IDS.has(to) ? to : FEATURED_HERO_ROUTE.toId,
  };
}

function buildHash(view: AppView, fromId: string, toId: string) {
  const params = new URLSearchParams();
  params.set('from', fromId);
  params.set('to', toId);
  const base = view === 'landing' ? '#/' : `#/${view}`;
  return `${base}?${params.toString()}`;
}

export function App() {
  const [initialRoute] = useState(parseLocation);
  const [view, setView] = useState<AppView>(initialRoute.view);
  const [fromId, setFromId] = useState<string>(initialRoute.fromId);
  const [toId, setToId] = useState<string>(initialRoute.toId);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [modal, setModal] = useState<'report' | 'about' | null>(null);
  const [reportContext, setReportContext] = useState<ReportContext | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('tracks-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem('tracks-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const nextHash = buildHash(view, fromId, toId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [view, fromId, toId]);

  useEffect(() => {
    const syncFromLocation = () => {
      const next = parseLocation();
      setView(next.view);
      setFromId(next.fromId);
      setToId(next.toId);
      setSelectedPlace(null);
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const openReport = (context?: { stepId?: string }) => {
    setReportContext({ fromId, toId, ...context });
    setModal('report');
  };

  const closeModal = () => {
    setModal(null);
    setReportContext(null);
  };

  const navigateTo = (next: AppView) => {
    setSelectedPlace(null);
    if (next !== view) {
      setView(next);
      window.history.pushState(null, '', buildHash(next, fromId, toId));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDirectionsFor = (place: Place) => {
    const nextFrom = fromId === place.id ? 'entrance' : fromId;
    setFromId(nextFrom);
    setToId(place.id);
    setSelectedPlace(null);
    setView('directions');
    window.history.pushState(
      null,
      '',
      buildHash('directions', nextFrom, place.id)
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-zinc-950 transition-colors dark:bg-[#0d0f13] dark:text-zinc-50">
      <Navbar
        activeView={view}
        onNavigate={navigateTo}
        onOpenReport={() => openReport()}
        onOpenAbout={() => setModal('about')}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
              Loading…
            </div>
          }
        >
          {view === 'landing' ? (
            <>
              <LandingHero
                fromId={fromId}
                toId={toId}
                onChangeFrom={setFromId}
                onChangeTo={setToId}
                onStartDirections={() => navigateTo('directions')}
              />
              <LandingSections
                onNavigate={navigateTo}
                onQuickRoute={handleOpenDirectionsFor}
              />
            </>
          ) : view === 'directions' ? (
            <DirectionsView
              fromId={fromId}
              toId={toId}
              onChangeFrom={setFromId}
              onChangeTo={setToId}
              onBackToMap={() => navigateTo('map')}
              onBackToHome={() => navigateTo('landing')}
              onReportStep={(stepId) => openReport({ stepId })}
            />
          ) : (
            <AppShell
              mode={view}
              selectedPlace={selectedPlace}
              onSelectPlace={setSelectedPlace}
              onGetDirections={handleOpenDirectionsFor}
              onBackToHero={() => navigateTo('landing')}
            />
          )}
        </Suspense>
      </main>

      {view !== 'directions' ? (
        <Footer
          onNavigate={navigateTo}
          onQuickRoute={handleOpenDirectionsFor}
          onOpenReport={() => openReport()}
          onOpenAbout={() => setModal('about')}
        />
      ) : null}

      <InfoModals modal={modal} reportContext={reportContext} onClose={closeModal} />
    </div>
  );
}

export default App;
