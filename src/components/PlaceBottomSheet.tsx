import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Layers, MapPin, Navigation, X } from 'lucide-react';
import { FLOORS, type Place } from '../data/graph';

interface PlaceBottomSheetProps {
  place: Place | null;
  onClose: () => void;
  onGetDirections: (place: Place) => void;
}

export function PlaceBottomSheet({
  place,
  onClose,
  onGetDirections,
}: PlaceBottomSheetProps) {
  const floorInfo = place ? FLOORS[place.floor] : null;

  return (
    <AnimatePresence>
      {place ? (
        <>
          {/* Backdrop */}
          <motion.div
            key="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-zinc-950/35 backdrop-blur-[2px]"
          />

          {/* Sliding bottom sheet */}
          <motion.div
            key="sheet-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="place-sheet-title"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-2xl rounded-t-3xl border border-zinc-200/90 bg-white px-5 pb-7 pt-3 shadow-2xl sm:bottom-6 sm:rounded-3xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Drag handle */}
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    <Layers className="h-3 w-3 text-[#f05a28]" />
                    {floorInfo?.label ?? place.floor}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {place.building}
                  </span>
                  {!place.confirmed ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <AlertCircle className="h-3 w-3" />
                      position to confirm
                    </span>
                  ) : null}
                </div>

                <h3
                  id="place-sheet-title"
                  className="font-display mt-2.5 text-xl font-bold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50"
                >
                  {place.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close place details"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 text-sm dark:border-zinc-800 dark:bg-zinc-950/60">
              <div className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f05a28]" />
                <p className="leading-snug">{place.cue}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onGetDirections(place)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Navigation className="h-4 w-4 text-[#f05a28]" />
                Get directions
              </button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
