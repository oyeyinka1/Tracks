import type { MouseEvent } from 'react';
import { Compass, HelpCircle, Map as MapIcon, Moon, Search, Sun, Users } from 'lucide-react';
import ShinyText from './reactbits/ShinyText';
import PillNav, { type PillNavItem } from './reactbits/PillNav';
import StaggeredMenu, { type StaggeredMenuItem } from './reactbits/StaggeredMenu';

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
  { label: 'Map', href: '#map' },
  { label: 'Lecturers', href: '#lecturers' },
  { label: 'How it works', href: '#help' },
];

const MOBILE_MENU_ITEMS: StaggeredMenuItem[] = [
  { label: 'Map', ariaLabel: 'Open SICT campus map', link: '#map' },
  { label: 'Find a place', ariaLabel: 'Find an office or lecture room', link: '#find' },
  { label: 'Lecturers', ariaLabel: 'Browse level advisers and HODs', link: '#lecturers' },
  { label: 'How it works', ariaLabel: 'How Tracks works', link: '#help' },
  { label: 'Report error', ariaLabel: 'Report a wrong direction', link: '#report' },
  { label: 'About', ariaLabel: 'About Tracks', link: '#about' },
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
  const activeHref =
    activeView === 'landing'
      ? ''
      : activeView === 'lecturers'
        ? '#lecturers'
        : activeView === 'help'
          ? '#help'
          : '#map';

  const handlePillClick = (
    item: PillNavItem,
    _index: number,
    event: MouseEvent<HTMLElement>
  ) => {
    event.preventDefault();
    if (item.href === '#lecturers') {
      onNavigate('lecturers');
    } else if (item.href === '#help') {
      onNavigate('help');
    } else {
      onNavigate('map');
    }
  };

  const handleMobileMenuItemClick = (
    item: StaggeredMenuItem,
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    if (item.link === '#map') onNavigate('map');
    else if (item.link === '#find') onNavigate('find');
    else if (item.link === '#lecturers') onNavigate('lecturers');
    else if (item.link === '#help') onNavigate('help');
    else if (item.link === '#report') onOpenReport();
    else if (item.link === '#about') onOpenAbout();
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

          {/* Mobile right controls: Theme toggle neatly spaced left of StaggeredMenu button */}
          <div className="flex items-center pr-20 md:hidden">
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

      {/* Mobile React Bits StaggeredMenu */}
      <div className="md:hidden">
        <StaggeredMenu
          isFixed
          position="right"
          hideHeaderLogo
          panelTheme={isDark ? 'dark' : 'light'}
          colors={isDark ? ['#181b22', '#f05a28'] : ['#f4f4f5', '#f05a28']}
          accentColor="#f05a28"
          menuButtonColor={isDark ? '#f4f4f5' : '#18181b'}
          openMenuButtonColor={isDark ? '#f4f4f5' : '#18181b'}
          items={MOBILE_MENU_ITEMS}
          displaySocials={false}
          displayItemNumbering
          onItemClick={handleMobileMenuItemClick}
        />
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200/80 bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-lg md:hidden dark:border-zinc-800/90 dark:bg-[#0d0f13]/95"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          {[
            { id: 'map' as const, label: 'Map', icon: MapIcon },
            { id: 'find' as const, label: 'Find', icon: Search },
            { id: 'lecturers' as const, label: 'Lecturers', icon: Users },
            { id: 'help' as const, label: 'Help', icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive =
              activeView === tab.id ||
              (tab.id === 'map' && activeView === 'directions') ||
              (tab.id === 'find' && activeView === 'landing');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  isActive
                    ? 'text-[#f05a28]'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
