import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Flag,
  HelpCircle,
  Home,
  Info,
  Map as MapIcon,
  Menu,
  Moon,
  Search,
  Sun,
  Users,
  X,
} from 'lucide-react';
import ShinyText from './reactbits/ShinyText';
import PillNav, { type PillNavItem } from './reactbits/PillNav';

export type AppView = 'landing' | 'map' | 'find' | 'directions' | 'lecturers' | 'help';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenReport: () => void;
  onOpenAbout: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const PILL_ITEMS: PillNavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Map', href: '#map' },
  { label: 'Lecturers', href: '#lecturers' },
  { label: 'How it works', href: '#help' },
];

const MOBILE_TABS = [
  { id: 'landing' as const, label: 'Home', icon: Home },
  { id: 'map' as const, label: 'Map', icon: MapIcon },
  { id: 'find' as const, label: 'Find', icon: Search },
  { id: 'lecturers' as const, label: 'Lecturers', icon: Users },
];

function RouteMarkIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="5.5" cy="18.5" r="3" className="fill-[#f05a28]" />
      <path
        d="M8.5 18.5H13.5C15.1569 18.5 16.5 17.1569 16.5 15.5V9.5C16.5 7.84315 17.8431 6.5 19.5 6.5H20"
        className="stroke-zinc-900 dark:stroke-zinc-100"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="19.5"
        cy="6.5"
        r="2.5"
        className="fill-white stroke-[#f05a28] dark:fill-zinc-950"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Navbar({
  activeView,
  onNavigate,
  onOpenReport,
  onOpenAbout,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const activeHref =
    activeView === 'landing'
      ? '#home'
      : activeView === 'lecturers'
        ? '#lecturers'
        : activeView === 'help'
          ? '#help'
          : '#map';

  const handleMobileNavigate = (view: AppView) => {
    setMobileSheetOpen(false);
    onNavigate(view);
  };

  const handlePillClick = (
    item: PillNavItem,
    _index: number,
    event: MouseEvent<HTMLElement>
  ) => {
    event.preventDefault();
    if (item.href === '#home') {
      onNavigate('landing');
    } else if (item.href === '#lecturers') {
      onNavigate('lecturers');
    } else if (item.href === '#help') {
      onNavigate('help');
    } else {
      onNavigate('map');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-zinc-200/70 bg-white/85 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-[#0d0f13]/85">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
          {/* Left: Tracks Wordmark with React Bits ShinyText */}
          <div className="flex items-center justify-self-start">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="group inline-flex cursor-pointer items-center gap-2.5 text-left focus:outline-none"
              aria-label="Tracks home"
            >
              <RouteMarkIcon />
              <span className="font-display text-xl font-bold tracking-[-0.03em]">
                <ShinyText
                  text="Tracks"
                  color={isDark ? '#f4f4f5' : '#141414'}
                  shineColor={isDark ? '#f05a28' : '#71717a'}
                  speed={3.2}
                  delay={1.4}
                  shineWidth={35}
                  className="font-display font-bold"
                />
              </span>
            </button>
          </div>

          {/* Center: React Bits PillNav (Desktop & Tablet) */}
          <div className="hidden justify-self-center md:flex md:items-center md:justify-center">
            <PillNav
              items={PILL_ITEMS}
              activeHref={activeHref}
              onItemClick={handlePillClick}
              theme={isDark ? 'dark' : 'light'}
              size="md"
              surface="glass"
              itemStyle="plain"
              hoverEffect="glide"
              indicator="pill"
              collapse="never"
              highlightColor={isDark ? '#f4f4f5' : '#141414'}
              highlightTextColor={isDark ? '#111318' : '#ffffff'}
              ariaLabel="Primary navigation"
            />
          </div>

          {/* Right: Theme Toggle & Open Map CTA (Desktop & Tablet) */}
          <div className="hidden items-center justify-self-end gap-2.5 md:flex">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white/80 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 lg:px-5 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Compass className="h-4 w-4 text-[#f05a28]" />
              Open map
            </button>
          </div>

          {/* Mobile right controls */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* More sheet for mobile */}
      <AnimatePresence>
        {mobileSheetOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileSheetOpen(false)}
              className="fixed inset-0 z-40 cursor-default bg-zinc-950/25 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-md overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/95 p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.5)] backdrop-blur-xl md:hidden dark:border-zinc-700/80 dark:bg-[#13161d]/95"
            >
              <div className="flex items-center justify-between px-3 pb-1.5 pt-2">
                <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  More
                </span>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    onNavigate('help');
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800/80"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#f05a28] dark:bg-zinc-800">
                    <HelpCircle className="h-4 w-4" />
                  </span>
                  How Tracks works
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    onOpenReport();
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800/80"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#f05a28] dark:bg-zinc-800">
                    <Flag className="h-4 w-4" />
                  </span>
                  Report error
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    onOpenAbout();
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800/80"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#f05a28] dark:bg-zinc-800">
                    <Info className="h-4 w-4" />
                  </span>
                  About Tracks
                </button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>

      {/* Mobile floating menu bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="mx-auto flex max-w-md items-center gap-1 rounded-2xl border border-zinc-200/80 bg-white/85 p-1.5 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-zinc-700/70 dark:bg-[#11141a]/88">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              activeView === tab.id ||
              (tab.id === 'map' && activeView === 'directions');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleMobileNavigate(tab.id)}
                className={`relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium transition ${
                  isActive
                    ? 'bg-[#f05a28] text-white shadow-[0_10px_20px_-10px_rgba(240,90,40,0.75)]'
                    : 'text-zinc-500 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileSheetOpen((prev) => !prev)}
            aria-label="More menu"
            aria-expanded={mobileSheetOpen}
            className={`relative flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 text-[10px] font-medium transition ${
              mobileSheetOpen
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                : 'text-zinc-500 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
            }`}
          >
            <Menu className="h-4 w-4" />
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
