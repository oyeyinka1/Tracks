import { ArrowRight, ChevronDown, CircleDot, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import SplitText from './reactbits/SplitText';
import { PLACES } from '../data/graph';
import { getRoute } from '../data/routes';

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

  return (
    <section className="relative flex w-full flex-col justify-between overflow-hidden bg-white lg:min-h-[calc(100svh-4rem)] dark:bg-[#0d0f13]">
      {/* Full-bleed faint ground.svg map background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/maps/ground.svg"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-[1.04] object-cover object-[56%_42%] opacity-[0.28] transition-opacity duration-300 sm:object-center sm:opacity-[0.22] lg:opacity-[0.22] dark:opacity-[0.16] dark:invert sm:dark:opacity-[0.12] lg:dark:opacity-[0.14]"
        />
        {/* Readability gradient — lighter on phones so the map stays visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/82 via-white/64 to-white/52 lg:bg-gradient-to-r lg:from-white lg:via-white/88 lg:to-transparent dark:from-[#0d0f13]/84 dark:via-[#0d0f13]/70 dark:to-[#0d0f13]/58 lg:dark:from-[#0d0f13] lg:dark:via-[#0d0f13]/88 lg:dark:to-transparent" />
      </div>

      {/* Quiet map status pill */}
      <div className="pointer-events-none absolute right-6 top-24 z-10 hidden items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600 shadow-sm backdrop-blur-md lg:inline-flex xl:right-10 dark:border-zinc-700/70 dark:bg-zinc-900/60 dark:text-zinc-300">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
        Ground floor · Directions
      </div>

      {/* Main foreground hero content */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-7 pt-5 sm:px-6 sm:pb-12 sm:pt-14 lg:px-10 lg:pb-12 lg:pt-20">
        <div className="max-w-xl">
          <p className="font-mono-label mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-600 shadow-xs backdrop-blur-sm sm:px-3 sm:text-[11px] dark:border-zinc-800/80 dark:bg-zinc-900/75 dark:text-zinc-300">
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
            className="font-display pb-1.5 text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-zinc-950 sm:text-[3.35rem] lg:text-[4rem] dark:text-zinc-50"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 sm:mt-3 sm:text-base dark:text-zinc-400"
          >
            Level advisers, lecture rooms, labs, and offices — with simple floor-by-floor directions.
          </motion.p>

          {/* Two pill inputs + start button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-5 rounded-2xl border border-zinc-200/80 bg-white/80 p-3 shadow-[0_20px_45px_-28px_rgba(15,23,42,0.45)] backdrop-blur-md sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none dark:border-zinc-700/70 dark:bg-zinc-900/75 sm:dark:bg-transparent"
          >
            <div className="flex flex-col gap-2.5 sm:flex-1 sm:flex-row sm:items-center sm:gap-2.5">
              {/* From pill */}
              <label className="relative flex min-h-[48px] flex-1 items-center gap-2 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-2.5 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/95 dark:focus-within:border-zinc-600">
                <CircleDot className="h-4 w-4 shrink-0 text-[#f05a28]" />
                <span className="font-mono-label shrink-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                  From
                </span>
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
                        {place.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                </div>
              </label>

              {/* To pill */}
              <label
                title={destinationPlace?.name}
                className="relative flex min-h-[48px] flex-1 items-center gap-2 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-2.5 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/95 dark:focus-within:border-zinc-600"
              >
                <MapPin className="h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
                <span className="font-mono-label shrink-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                  To
                </span>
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
            </div>

            {/* Round arrow button (full width CTA on phones, compact square/round on sm+) */}
            <button
              type="button"
              onClick={onStartDirections}
              aria-label="Get walking directions"
              className="mt-2.5 inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-200 sm:mt-0 sm:w-12 sm:px-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <span className="sm:hidden">Start</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Compact mobile route stats */}
            <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-zinc-200/70 px-1 pt-2.5 sm:hidden dark:border-zinc-700/60">
              <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                {activeRoute.distanceMeters} m · {activeRoute.durationMinutes} min walk
              </span>
              <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                {PLACES.length} spots
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom-left compact info card (desktop) */}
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
