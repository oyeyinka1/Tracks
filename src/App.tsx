import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { DirectionsView } from './components/DirectionsView';
import { Footer } from './components/Footer';
import { InfoModals } from './components/InfoModals';
import { LandingHero } from './components/LandingHero';
import { LandingSections } from './components/LandingSections';
import { Navbar, type AppView } from './components/Navbar';
import type { Place } from './data/places';
import { FEATURED_HERO_ROUTE } from './data/routes';

export function App() {
  const [view, setView] = useState<AppView>('landing');
  const [fromId, setFromId] = useState<string>(FEATURED_HERO_ROUTE.fromId);
  const [toId, setToId] = useState<string>(FEATURED_HERO_ROUTE.toId);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [modal, setModal] = useState<'report' | 'about' | null>(null);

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

  const navigateTo = (next: AppView) => {
    setSelectedPlace(null);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDirectionsFor = (place: Place) => {
    setToId(place.id);
    if (fromId === place.id) {
      setFromId('sict-entrance');
    }
    setSelectedPlace(null);
    setView('directions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-zinc-950 transition-colors dark:bg-[#0d0f13] dark:text-zinc-50">
      <Navbar
        activeView={view}
        onNavigate={navigateTo}
        onOpenReport={() => setModal('report')}
        onOpenAbout={() => setModal('about')}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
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
      </main>

      <Footer
        onNavigate={navigateTo}
        onQuickRoute={handleOpenDirectionsFor}
        onOpenReport={() => setModal('report')}
        onOpenAbout={() => setModal('about')}
      />

      <InfoModals modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}

export default App;
