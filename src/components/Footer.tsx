import type { AppView } from './Navbar';
import { PLACES, type Place } from '../data/graph';

const getPlaceById = (id: string) => PLACES.find((p) => p.id === id);

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onQuickRoute: (place: Place) => void;
  onOpenReport: () => void;
  onOpenAbout: () => void;
}

export function Footer({
  onNavigate,
  onQuickRoute,
  onOpenReport,
  onOpenAbout,
}: FooterProps) {
  const quickSpots = [
    { label: 'Level Adviser (300L)', placeId: 'level-adviser' },
    { label: "Dean's Office", placeId: 'dean' },
    { label: 'SLR 1', placeId: 'slr1' },
    { label: 'SICT Canteen', placeId: 'canteen' },
  ];

  return (
    <footer className="border-t border-zinc-200/80 bg-white pb-24 pt-10 text-sm text-zinc-600 md:pb-10 dark:border-zinc-800/80 dark:bg-[#0d0f13] dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#f05a28]" />
              <span className="font-display text-base font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50">
                Tracks
              </span>
              <span className="rounded-md border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                v1 · SICT
              </span>
            </div>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              Practical indoor directions for SICT freshers and campus visitors. Built floor-by-floor around real corridor landmarks.
            </p>
          </div>

          {/* Explore column */}
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {[
                { label: 'Home', view: 'landing' as const },
                { label: 'Map', view: 'map' as const },
                { label: 'Find a place', view: 'find' as const },
                { label: 'Lecturers', view: 'lecturers' as const },
                { label: 'How it works', view: 'help' as const },
              ].map((link) => (
                <li key={link.view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.view)}
                    className="cursor-pointer transition hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Spots column */}
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
              Quick spots
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {quickSpots.map((spot) => {
                const place = getPlaceById(spot.placeId);
                if (!place) return null;
                return (
                  <li key={spot.placeId}>
                    <button
                      type="button"
                      onClick={() => onQuickRoute(place)}
                      className="cursor-pointer transition hover:text-zinc-950 dark:hover:text-zinc-100"
                    >
                      {spot.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Feedback & Info column */}
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
              Feedback
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="cursor-pointer transition hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Report a wrong direction
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="cursor-pointer transition hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  About
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom minimal hairline bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/70 pt-5 text-[11px] text-zinc-400 dark:border-zinc-800/80 dark:text-zinc-500">
          <span className="font-mono-label tracking-[0.06em]">
            Tracks · School of Information &amp; Communication Technology
          </span>
          <span className="font-mono-label tracking-[0.06em]">
            More faculties in next releases
          </span>
        </div>
      </div>
    </footer>
  );
}
