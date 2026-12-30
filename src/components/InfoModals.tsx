import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ReportContext } from '../types/reports';

const ReportDirectionModal = lazy(() =>
  import('./ReportDirectionModal').then((module) => ({
    default: module.ReportDirectionModal,
  }))
);

interface InfoModalsProps {
  modal: 'report' | 'about' | null;
  reportContext: ReportContext | null;
  onClose: () => void;
}

export function InfoModals({ modal, reportContext, onClose }: InfoModalsProps) {
  return (
    <>
      {modal === 'report' ? (
        <Suspense fallback={null}>
          <ReportDirectionModal
            open
            context={reportContext}
            onClose={onClose}
          />
        </Suspense>
      ) : null}

      <AnimatePresence>
        {modal === 'about' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-[2px]"
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  About Tracks
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong className="text-zinc-900 dark:text-zinc-100">Tracks</strong> helps SICT freshers and campus visitors locate level advisers, HODs, lecture rooms, and admin offices with practical floor-by-floor cues.
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500">
                  Built with custom indoor vector wayfinding — starting with SICT and designed to expand across campus faculties.
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
