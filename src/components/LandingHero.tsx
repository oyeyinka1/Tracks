import { ArrowRight, CircleDot, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import mapBgUrl from '../assets/map-bg.svg';
import SplitText from './reactbits/SplitText';
import { PLACES } from '../data/places';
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
  const startPlaces = PLACES.filter(
    (p) => p.category === 'entrance' || p.category === 'lecture' || p.category === 'amenity'
  );

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-white dark:bg-[#0d0f13]">
      {/* Full-bleed faint architectural map background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={mapBgUrl}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-[1.03] object-cover object-center opacity-35 transition-opacity duration-300 sm:opacity-65 dark:opacity-20 dark:invert sm:dark:opacity-25"
        />
        {/* Left-to-right readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/60 lg:bg-gradient-to-r lg:from-white lg:via-white/88 lg:to-transparent dark:from-[#0d0f13]/95 dark:via-[#0d0f13]/82 dark:to-[#0d0f13]/50 lg:dark:from-[#0d0f13] lg:dark:via-[#0d0f13]/88 lg:dark:to-transparent" />
      </div>

      {/* Animated accent route line overlay (kept visible on both mobile and desktop) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-55 sm:opacity-90 lg:opacity-100"
          aria-hidden="true"
        >
          {/* Subtle route glow / shadow under-stroke */}
          <motion.path
            d="M 900 715 L 882 545 L 1228 380 L 1234 235"
            fill="none"
            stroke="#f05a28"
            strokeOpacity="0.18"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          />

          {/* Main crisp accent route stroke */}
          <motion.path
            d="M 900 715 L 882 545 L 1228 380 L 1234 235"
            fill="none"
            stroke="#f05a28"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          />

          {/* Dotted final approach segment */}
          <motion.line
            x1="1234"
            y1="235"
            x2="1138"
            y2="235"
            stroke="#f05a28"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1.5 9"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 0.6, delay: 1.55, ease: 'easeOut' }}
          />

          {/* Pulsing start node */}
          <g transform="translate(900, 715)">
            <motion.circle
              r="24"
              fill="#f05a28"
              initial={{ scale: 0.6, opacity: 0.28 }}
              animate={{ scale: [0.7, 1.55, 0.7], opacity: [0.28, 0.04, 0.28] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle r="17" fill="#f05a28" fillOpacity="0.16" />
            <circle r="12.5" fill="#f05a28" />
            <path d="M0 -5.5L4.5 4.5L0 2.2L-4.5 4.5Z" fill="#ffffff" />
          </g>

          {/* Pulsing destination dot */}
          <g transform="translate(1234, 235)">
            <motion.circle
              r="20"
              fill="#f05a28"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.24, 0.05, 0.24] }}
              transition={{ duration: 2.8, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle r="5" fill="#f05a28" />
          </g>

          {/* Final destination pin */}
          <motion.circle
            cx="1138"
            cy="235"
            r="4.5"
            fill="#f05a28"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 1.95 }}
          />
        </svg>

        {/* Monospace "DESTINATION" tag anchored near the dotted end */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.8 }}
          className="absolute right-[13%] top-[30%] hidden rounded-md border border-zinc-200/90 bg-white/95 px-2.5 py-1.5 shadow-sm backdrop-blur-sm sm:block dark:border-zinc-700/80 dark:bg-zinc-900/95"
        >
          <span className="font-mono-label block text-[10px] font-medium tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            DESTINATION
          </span>
        </motion.div>

        {/* Mobile compact destination badge so route endpoint remains clear on small screens */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 1.6 }}
          className="absolute right-4 top-4 rounded-md border border-zinc-200/90 bg-white/90 px-2 py-1 shadow-xs backdrop-blur-sm sm:hidden dark:border-zinc-800 dark:bg-zinc-900/90"
        >
          <span className="font-mono-label flex items-center gap-1.5 text-[10px] font-medium tracking-[0.15em] text-zinc-600 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
            DESTINATION
          </span>
        </motion.div>

        {/* Reserved stage on the right for the future SICT character illustration */}
        <div
          id="hero-character-slot"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-[6%] hidden h-64 w-52 lg:block"
        />
      </div>

      {/* Main foreground hero content */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-24 pt-12 sm:px-6 sm:pt-20 md:pb-12 lg:px-10 lg:pt-24">
        <div className="max-w-xl">
          {/* Headline using React Bits SplitText */}
          <SplitText
            text="Never lost on campus again."
            tag="h1"
            splitType="words"
            effect="rise"
            trigger="load"
            delay={70}
            duration={0.85}
            textAlign="left"
            className="font-display text-[2.45rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-zinc-950 sm:text-[3.5rem] lg:text-[4rem] dark:text-zinc-50"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400"
          >
            Find level advisers, lecture rooms, and faculty offices across SICT with clear floor-by-floor cues.
          </motion.p>

          {/* Two pill inputs + round arrow button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center"
          >
            {/* From pill */}
            <label className="relative flex flex-1 items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-zinc-50/95 px-3.5 py-3 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-within:border-zinc-600">
              <CircleDot className="h-4 w-4 shrink-0 text-[#f05a28]" />
              <div className="min-w-0 flex-1">
                <span className="sr-only">From location</span>
                <select
                  value={fromId}
                  onChange={(e) => onChangeFrom(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                >
                  {startPlaces.map((place) => (
                    <option
                      key={place.id}
                      value={place.id}
                      className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      From: {place.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            {/* To pill */}
            <label className="relative flex flex-1 items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-zinc-50/95 px-3.5 py-3 shadow-xs transition focus-within:border-zinc-400 focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-900/90 dark:focus-within:border-zinc-600">
              <MapPin className="h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
              <div className="min-w-0 flex-1">
                <span className="sr-only">Destination</span>
                <select
                  value={toId}
                  onChange={(e) => onChangeTo(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                >
                  <option value="" disabled className="bg-white text-zinc-500">
                    To: Where do you want to go?
                  </option>
                  {PLACES.filter((p) => p.id !== fromId).map((place) => (
                    <option
                      key={place.id}
                      value={place.id}
                      className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                    >
                      To: {place.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            {/* Round arrow button */}
            <button
              type="button"
              onClick={onStartDirections}
              aria-label="Get walking directions"
              className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-200 sm:w-11 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>

        {/* Bottom-left compact info card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="mt-12 w-full max-w-sm"
        >
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white/85 px-5 py-4 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85">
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
