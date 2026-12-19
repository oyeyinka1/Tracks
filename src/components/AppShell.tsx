import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ChevronRight,
  MapPin,
  Navigation,
  Search,
  X,
} from 'lucide-react';
import {
  FLOORS,
  PEOPLE,
  PLACES,
  type FloorId,
  type Place,
} from '../data/graph';
import { FloorMap } from './FloorMap';
import { PlaceBottomSheet } from './PlaceBottomSheet';

interface AppShellProps {
  mode: 'map' | 'find' | 'lecturers' | 'help';
  selectedPlace: Place | null;
  onSelectPlace: (place: Place | null) => void;
  onGetDirections: (place: Place) => void;
  onBackToHero: () => void;
}

interface QuickChip {
  id: string;
  label: string;
  category?: string;
  placeId?: string;
  tag?: string;
}

const QUICK_CHIPS: QuickChip[] = [
  { id: 'level-adviser', label: 'Level Adviser', category: 'adviser' },
  { id: 'deans-office', label: "Dean's Office", placeId: 'dean' },
  { id: 'hods', label: 'HODs', category: 'hod-office' },
  { id: 'slr', label: 'SLR 1-4', tag: 'slr' },
  { id: 'canteen', label: 'Canteen', placeId: 'canteen' },
  { id: 'labs', label: 'Labs & Halls', category: 'lecture-hall' },
];

const placesById = new Map(PLACES.map((p) => [p.id, p]));

export function AppShell({
  mode,
  selectedPlace,
  onSelectPlace,
  onGetDirections,
  onBackToHero,
}: AppShellProps) {
  const [query, setQuery] = useState('');
  const [activeChipId, setActiveChipId] = useState<string | null>(null);
  const [activeFloor, setActiveFloor] = useState<FloorId>('ground');

  const activeChip = QUICK_CHIPS.find((c) => c.id === activeChipId) ?? null;

  const filteredPlaces = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PLACES.filter((place) => {
      if (activeChip?.category && place.category !== activeChip.category) {
        return false;
      }
      if (activeChip?.placeId && place.id !== activeChip.placeId) {
        return false;
      }
      if (activeChip?.tag && !place.tags.includes(activeChip.tag)) {
        return false;
      }
      if (!trimmed) return true;
      const floorLabel = FLOORS[place.floor].label.toLowerCase();
      return (
        place.name.toLowerCase().includes(trimmed) ||
        place.building.toLowerCase().includes(trimmed) ||
        floorLabel.includes(trimmed) ||
        place.floor.toLowerCase().includes(trimmed) ||
        place.tags.some((tag) => tag.toLowerCase().includes(trimmed))
      );
    });
  }, [query, activeChip]);

  const handleChipTap = (chip: QuickChip) => {
    if (chip.placeId) {
      const target = placesById.get(chip.placeId);
      if (target) {
        setActiveChipId(chip.id);
        setActiveFloor(target.floor);
        onSelectPlace(target);
        return;
      }
    }
    setActiveChipId((prev) => (prev === chip.id ? null : chip.id));
  };

  if (mode === 'lecturers') {
    return (
      <section className="mx-auto max-w-5xl px-4 pb-28 pt-8 sm:px-6 md:pb-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#f05a28]">
              SICT Directory
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Lecturers &amp; Academic Offices
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Tap any office to view its floor location and walk straight there.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToHero}
            className="cursor-pointer rounded-full border border-zinc-200 px-4 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Back to overview
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {PEOPLE.map((person) => {
            const office = placesById.get(person.placeId);
            const floorLabel = office ? FLOORS[office.floor].label : '';
            return (
              <div
                key={person.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {floorLabel} · {office?.building ?? 'Department building'}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {person.department}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {person.name}
                  </h3>
                  {office ? (
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {office.cue}
                    </p>
                  ) : null}
                  {office && !office.confirmed ? (
                    <p className="mt-2 inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <AlertCircle className="h-3 w-3" />
                      position to confirm
                    </p>
                  ) : null}
                </div>

                {office ? (
                  <div className="mt-4 flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlace(office)}
                      className="flex-1 cursor-pointer rounded-xl border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-800 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      Office details
                    </button>
                    <button
                      type="button"
                      onClick={() => onGetDirections(office)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#f05a28]" />
                      Directions
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <PlaceBottomSheet
          place={selectedPlace}
          onClose={() => onSelectPlace(null)}
          onGetDirections={onGetDirections}
        />
      </section>
    );
  }

  if (mode === 'help') {
    return (
      <section className="mx-auto max-w-4xl px-4 pb-28 pt-8 sm:px-6 md:pb-16 lg:px-8">
        <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#f05a28]">
          How Tracks Works
        </p>
        <h2 className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-zinc-950 sm:text-3xl dark:text-zinc-50">
          Built for your first week in SICT — and after.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          Outdoor GPS stops working once you enter a faculty block. Tracks calculates the shortest indoor path across SICT corridors and staircases with turn-by-turn cues.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Pick where you are standing',
              body: 'Start from SICT Entrance, LT1, Canteen, or any room you already recognize.',
            },
            {
              step: '02',
              title: 'Search by office or intent',
              body: 'Look up "Level Adviser", "Dean", "SLR 2", or a lecturer name without memorizing floor maps.',
            },
            {
              step: '03',
              title: 'Follow step-by-step cues',
              body: 'Each step follows the actual floor plan, switching floors automatically at the stairs.',
            },
          ].map((card) => (
            <div
              key={card.step}
              className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/80"
            >
              <span className="font-mono-label text-xs font-semibold text-[#f05a28]">
                {card.step}
              </span>
              <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Home / Map Explorer screen
  const showSearchResults = query.trim().length > 0 || activeChip !== null;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 md:pb-16 lg:px-8">
      {/* Large search bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Where do you want to go?"
          aria-label="Where do you want to go?"
          className="w-full rounded-2xl border border-zinc-200/90 bg-white py-4 pl-12 pr-12 text-base font-medium text-zinc-900 shadow-xs transition placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Quick chips */}
      <div className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-1">
        {QUICK_CHIPS.map((chip) => {
          const isActive = activeChipId === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => handleChipTap(chip)}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
        {activeChip ? (
          <button
            type="button"
            onClick={() => setActiveChipId(null)}
            className="shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Reset
          </button>
        ) : null}
      </div>

      {/* Filtered results list when searching or chip selected */}
      {showSearchResults ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90"
        >
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-zinc-400">
              {filteredPlaces.length} {filteredPlaces.length === 1 ? 'location' : 'locations'}
            </span>
          </div>
          {filteredPlaces.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No matching SICT spot found. Try "Level Adviser", "Dean", or "SLR 1".
            </p>
          ) : (
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {filteredPlaces.map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFloor(place.floor);
                      onSelectPlace(place);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-800/70"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-[#f05a28] dark:bg-zinc-800">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {place.name}
                          </p>
                          {!place.confirmed ? (
                            <span className="rounded bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                              position to confirm
                            </span>
                          ) : null}
                        </div>
                        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {FLOORS[place.floor].label} · {place.building}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ) : null}

      {/* Real SICT SVG Floor Map */}
      <div className="mt-5">
        <FloorMap
          activeFloor={activeFloor}
          onChangeFloor={setActiveFloor}
          selectedPlaceId={selectedPlace?.id ?? null}
          onSelectPlace={onSelectPlace}
        />
      </div>

      {/* Bottom sheet for tapped chip / search result / map pin */}
      <PlaceBottomSheet
        place={selectedPlace}
        onClose={() => onSelectPlace(null)}
        onGetDirections={onGetDirections}
      />
    </section>
  );
}
