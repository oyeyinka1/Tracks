import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Clock,
  Compass,
  Layers,
  MapPin,
  Navigation,
  Search,
  X,
} from 'lucide-react';
import mapBgUrl from '../assets/map-bg.svg';
import {
  LECTURERS,
  PLACES,
  QUICK_CHIPS,
  getPlaceById,
  type Place,
  type QuickChip,
} from '../data/places';
import { PlaceBottomSheet } from './PlaceBottomSheet';

interface AppShellProps {
  mode: 'map' | 'find' | 'lecturers' | 'help';
  selectedPlace: Place | null;
  onSelectPlace: (place: Place | null) => void;
  onGetDirections: (place: Place) => void;
  onBackToHero: () => void;
}

const FLOORS = ['Ground Floor', '1st Floor', '2nd Floor'] as const;

export function AppShell({
  mode,
  selectedPlace,
  onSelectPlace,
  onGetDirections,
  onBackToHero,
}: AppShellProps) {
  const [query, setQuery] = useState('');
  const [activeChipId, setActiveChipId] = useState<string | null>(null);
  const [activeFloor, setActiveFloor] = useState<(typeof FLOORS)[number]>('Ground Floor');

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
      if (!trimmed) return true;
      return (
        place.name.toLowerCase().includes(trimmed) ||
        place.shortName.toLowerCase().includes(trimmed) ||
        place.roomCode.toLowerCase().includes(trimmed) ||
        place.floor.toLowerCase().includes(trimmed) ||
        place.tags.some((tag) => tag.toLowerCase().includes(trimmed))
      );
    });
  }, [query, activeChip]);

  const floorPlaces = useMemo(
    () => PLACES.filter((place) => place.floor === activeFloor),
    [activeFloor]
  );

  const handleChipTap = (chip: QuickChip) => {
    if (chip.placeId) {
      const target = getPlaceById(chip.placeId);
      if (target) {
        setActiveChipId(chip.id);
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
              Level Advisers &amp; HODs
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Tap any office to preview its floor cue and walk straight there.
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
          {LECTURERS.map((lecturer) => {
            const office = getPlaceById(lecturer.officePlaceId);
            return (
              <div
                key={lecturer.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {lecturer.roomLabel} · {lecturer.floor}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {lecturer.department}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {lecturer.name}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{lecturer.role}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <Clock className="h-3.5 w-3.5 text-[#f05a28]" />
                    <span>{lecturer.officeHours}</span>
                  </div>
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
          Outdoor GPS stops working once you enter a faculty block. Tracks pairs your entry point with floor-aware cues and real landmarks.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Pick where you are standing',
              body: 'Start from SICT Entrance, the Shuttle Bay, or any hall you already recognize.',
            },
            {
              step: '02',
              title: 'Search by office or intent',
              body: 'Look up "Level Adviser", "clearance", "SLR 2", or tap a quick chip without memorizing room codes.',
            },
            {
              step: '03',
              title: 'Follow step-by-step cues',
              body: 'Each step names the staircase, wing, and corridor landmark so you never second-guess a turn.',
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
                    onClick={() => onSelectPlace(place)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-800/70"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-[#f05a28] dark:bg-zinc-800">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {place.name}
                        </p>
                        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {place.floor} · {place.roomCode} · {place.wing}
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

      {/* Placeholder area where the SICT SVG map will go */}
      <div className="mt-5 overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 bg-white/85 px-4 py-3 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/85">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#f05a28]" />
            <span className="font-mono-label text-xs font-medium uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-200">
              SICT Interactive Map Canvas
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {FLOORS.map((floor) => {
              const isSelected = activeFloor === floor;
              return (
                <button
                  key={floor}
                  type="button"
                  onClick={() => setActiveFloor(floor)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {floor}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[360px] w-full overflow-hidden sm:min-h-[430px]">
          <img
            src={mapBgUrl}
            alt="SICT map placeholder grid"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 dark:opacity-20 dark:invert"
          />

          <div className="relative z-10 flex h-full min-h-[360px] flex-col justify-between p-5 sm:min-h-[430px] sm:p-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3 py-1 text-xs text-zinc-600 shadow-xs backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300">
              <Layers className="h-3.5 w-3.5 text-[#f05a28]" />
              <span>
                Placeholder canvas for your custom SICT SVG · Showing {activeFloor} pins
              </span>
            </div>

            {/* Interactive sample pins for the active floor */}
            <div className="my-6 flex flex-wrap gap-2.5">
              {floorPlaces.map((place) => (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => onSelectPlace(place)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200/90 bg-white/95 px-3.5 py-2.5 text-left text-xs font-medium text-zinc-900 shadow-sm backdrop-blur-sm transition hover:border-[#f05a28] dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100 dark:hover:border-[#f05a28]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#f05a28]" />
                  <span>{place.shortName}</span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    {place.roomCode}
                  </span>
                </button>
              ))}
            </div>

            <p className="font-mono-label text-[11px] text-zinc-500 dark:text-zinc-400">
              Tap any pin above or use the search bar to open its floor card and directions.
            </p>
          </div>
        </div>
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
