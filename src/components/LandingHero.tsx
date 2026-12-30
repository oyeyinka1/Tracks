import { ArrowRight, ChevronDown, CircleDot, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import SplitText from './reactbits/SplitText';
import { PLACES } from '../data/graph';
import { getRoute } from '../data/routes';
import { RouteMapGraphic } from './RouteMapGraphic';

interface LandingHeroProps {
  fromId: string;
  toId: string;
  onChangeFrom: (id: string) => void;
  onChangeTo: (id: string) => void;
  onStartDirections: () => void;
}

export function LandingHero({
  fromId,
  toId,
  onChangeFrom,
  onChangeTo,
  onStartDirections,
}: LandingHeroProps) {
  const activeRoute = getRoute(fromId, toId);
  const destinationPlace = PLACES.find((place) => place.id === toId);
  const startPlaces = PLACES.filter(
    (p) => p.category === 'entrance' || p.category === 'lecture-hall' || p.category === 'canteen'
  );
  const isPlainHero =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('hero') === 'plain';

  return (
    <section className="relative flex w-full flex-col justify-between overflow-hidden bg-white lg:min-h-[calc(100svh-4rem)] dark:bg-[#0d0f13]">
      {/* Full-bleed faint ground.svg map background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/maps/ground.svg"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-[1.03] object-cover object-center opacity-[0.14] transition-opacity duration-300 sm:opacity-[0.18] lg:opacity-[0.22] dark:opacity-[0.10] dark:invert sm:dark:opacity-[0.12] lg:dark:opacity-[0.14]"
        />
        {/* Left-to-right readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/75 lg:bg-gradient-to-r lg:from-white lg:via-white/88 lg:to-transparent dark:from-[#0d0f13]/95 dark:via-[#0d0f13]/88 dark:to-[#0d0f13]/75 lg:dark:from-[#0d0f13] lg:dark:via-[#0d0f13]/88 lg:dark:to-transparent" />
      </div>

      {/* Quiet map status pill */}
      <div className="pointer-events-none absolute right-6 top-24 z-10 hidden items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600 shadow-sm backdrop-blur-md lg:inline-flex xl:right-10 dark:border-zinc-700/70 dark:bg-zinc-900/60 dark:text-zinc-300">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
        Ground floor · Directions
      </div>

      {/* Main foreground hero content */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-8 pt-4 sm:px-6 sm:pb-12 sm:pt-14 lg:px-10 lg:pb-12 lg:pt-20">
        <div className="max-w-xl">
          <p className="font-mono-label mb-3 hidden items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-600 backdrop-blur-sm sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
            SICT Wayfinding · v1
          </p>

          {/* Headline using React Bits SplitText */}
          <SplitText
            text="Find your way around SICT."
            tag="h1"
            splitType="words"
            effect="rise"
            trigger="load"
            from={{ opacity: 0, y: 24 }}
            to={{ opacity: 1, y: 0 }}
            delay={70}
            duration={0.85}
            textAlign="left"
            className="font-display pb-1.5 text-[2rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-zinc-950 sm:text-[3.35rem] lg:text-[4rem] dark:text-zinc-50"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-3 hidden max-w-md text-[15px] leading-relaxed text-zinc-600 sm:block sm:text-base dark:text-zinc-400"
          >
            Locate level advisers, lecture rooms, and admin offices across the School of Information &amp; Communication Technology.
          </motion.p>

          {/* Two pill inputs + round arrow button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-5 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:items-center"
          >
            {/* From pill */}
            <label className="relative flex min-h-[48px] flex-1 items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-zinc-50/95 px-3.5 py-2.5 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-within:border-zinc-600">
              <CircleDot className="h-4 w-4 shrink-0 text-[#f05a28]" />
              <div className="relative min-w-0 flex-1">
                <span className="sr-only">From location</span>
                <select
                  value={fromId}
                  onChange={(e) => onChangeFrom(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-5 text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                >
                  {startPlaces.map((place) => (
                    <option
                      key={place.id}
                      value={place.id}
                      className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      From: {place.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              </div>
            </label>

            {/* To pill */}
            <label
              title={destinationPlace?.name}
              className="relative flex min-h-[48px] flex-1 items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-zinc-50/95 px-3.5 py-2.5 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-within:border-zinc-600"
            >
              <MapPin className="h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
              <div className="relative min-w-0 flex-1">
                <span className="sr-only">Destination</span>
                <select
                  value={toId}
                  title={destinationPlace?.name}
                  onChange={(e) => onChangeTo(e.target.value)}
                  className="w-full cursor-pointer appearance-none truncate bg-transparent pr-5 text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                >
                  <option value="" disabled className="bg-white text-zinc-500">
                    Where do you want to go?
                  </option>
                  {PLACES.filter((p) => p.id !== fromId).map((place) => (
                    <option
                      key={place.id}
                      value={place.id}
                      className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      {place.id === 'level-adviser' ? 'Level Adviser (300L)' : place.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              </div>
            </label>

            {/* Round arrow button (full width CTA on phones, compact square/round on sm+) */}
            <button
              type="button"
              onClick={onStartDirections}
              aria-label="Get walking directions"
              className="inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-200 sm:w-12 sm:px-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <span className="sm:hidden">Start</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>

        {/* Mobile & Tablet Compact Live Map Preview */}
        {!isPlainHero ? (
          <div className="relative mt-4 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/85 backdrop-blur-sm lg:hidden dark:border-zinc-800 dark:bg-zinc-900/75">
            <div className="relative h-24 overflow-hidden bg-[#f7f4ec] sm:h-36 dark:bg-[#14171d]">
              <RouteMapGraphic
                route={activeRoute}
                focusRoute
                className="h-full w-full"
              />
              <span className="font-mono-label absolute left-3 top-2.5 rounded-full border border-zinc-200/80 bg-white/85 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-zinc-600 backdrop-blur-sm dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-300">
                Live map
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-zinc-200/80 bg-white/95 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/90">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  {destinationPlace?.name ?? activeRoute.summary}
                </p>
                <p className="font-mono-label mt-0.5 text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                  {activeRoute.distanceMeters} m · {activeRoute.durationMinutes} min
                </p>
              </div>
              <button
                type="button"
                onClick={onStartDirections}
                className="shrink-0 cursor-pointer rounded-lg bg-zinc-950 px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Start
              </button>
            </div>
          </div>
        ) : null}

        {/* Bottom-left compact info card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="mt-6 hidden w-full max-w-sm lg:mt-14 lg:block"
        >
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white/90 px-5 py-4 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/90">
            <div className="flex items-center gap-6">
              <div>
                <p className="font-mono-label text-[10px] font-medium tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  DISTANCE
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {activeRoute.distanceMeters} M
                </p>
              </div>

              <div>
                <p className="font-mono-label text-[10px] font-medium tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                  TIME
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {activeRoute.durationMinutes} MIN
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartDirections}
              className="cursor-pointer rounded-lg bg-zinc-950 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              START
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
