import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  Home,
  MapPin,
  Maximize2,
  MoveDownRight,
  MoveUpRight,
  X,
} from 'lucide-react';
import { FLOORS, PLACES, type FloorId } from '../data/graph';
import { getRoute, type StepDirection } from '../data/routes';
import { FloorMap } from './FloorMap';

interface DirectionsViewProps {
  fromId: string;
  toId: string;
  onChangeFrom: (id: string) => void;
  onChangeTo: (id: string) => void;
  onBackToMap: () => void;
  onBackToHome?: () => void;
  onReportStep?: (stepId: string) => void;
}

function StepIcon({ direction }: { direction: StepDirection }) {
  switch (direction) {
    case 'left':
      return <CornerUpLeft className="h-4 w-4" />;
    case 'right':
      return <CornerUpRight className="h-4 w-4" />;
    case 'stairs-up':
      return <MoveUpRight className="h-4 w-4" />;
    case 'stairs-down':
      return <MoveDownRight className="h-4 w-4" />;
    case 'arrive':
      return <CheckCircle2 className="h-4 w-4" />;
    default:
      return <ArrowUp className="h-4 w-4" />;
  }
}

export function DirectionsView({
  fromId,
  toId,
  onChangeFrom,
  onChangeTo,
  onBackToMap,
  onBackToHome,
  onReportStep,
}: DirectionsViewProps) {
  const route = useMemo(() => getRoute(fromId, toId), [fromId, toId]);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeFloor, setActiveFloor] = useState<FloorId>(
    route.path[0]?.floor ?? 'ground'
  );
  const [mapExpanded, setMapExpanded] = useState(false);
  const [routeEditorOpen, setRouteEditorOpen] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(false);

  useEffect(() => {
    setActiveStepIndex(0);
    setActiveFloor(route.path[0]?.floor ?? 'ground');
    setRouteEditorOpen(false);
    setStepsOpen(false);
  }, [fromId, toId, route]);

  useEffect(() => {
    if (!mapExpanded) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMapExpanded(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mapExpanded]);

  const totalSteps = route.steps.length;
  const clampedIndex = Math.min(activeStepIndex, Math.max(0, totalSteps - 1));
  const activeStep = route.steps[clampedIndex];
  const fromName = PLACES.find((place) => place.id === fromId)?.name ?? fromId;
  const toName = PLACES.find((place) => place.id === toId)?.name ?? toId;

  const selectStep = (index: number) => {
    setActiveStepIndex(index);
    const step = route.steps[index];
    if (step) {
      setActiveFloor(step.floorId);
    }
    setStepsOpen(false);
  };

  const handleSwap = () => {
    const prevFrom = fromId;
    onChangeFrom(toId);
    onChangeTo(prevFrom);
  };

  return (
    <section className="relative h-[calc(100svh-4rem)] w-full overflow-hidden bg-white dark:bg-[#0d0f13]">
      {/* Full-bleed interactive map */}
      <div className="absolute inset-0">
        <FloorMap
          fill
          frameless
          hideHeader
          hideRouteFloors
          controlsClassName="left-3 top-16 sm:top-24"
          activeFloor={activeFloor}
          onChangeFloor={setActiveFloor}
          routePath={route.path}
        />
      </div>

      {/* Floating top controls */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/90 px-3.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to map
          </button>
          {onBackToHome ? (
            <button
              type="button"
              onClick={onBackToHome}
              aria-label="Home"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/90 px-3 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Home</span>
            </button>
          ) : null}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3 py-2 font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600 shadow-sm backdrop-blur-md sm:flex dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-300">
            {route.distanceMeters} m · {route.durationMinutes} min
          </div>
          <button
            type="button"
            onClick={() => setMapExpanded(true)}
            aria-label="Expand map"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/90 px-3 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Expand map</span>
          </button>
        </div>
      </div>

      {/* Floating directions: bottom sheet on phones, bottom-right panel on desktop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 px-3 md:bottom-5 md:left-auto md:right-5 md:w-[400px] md:px-0 lg:right-6 lg:w-[420px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto flex max-h-[62svh] flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white/95 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.45)] backdrop-blur-xl md:max-h-[calc(100svh-8rem)] dark:border-zinc-700/80 dark:bg-[#12151c]/95"
        >
          {/* Mobile sheet handle */}
          <div className="flex justify-center pt-2 md:hidden">
            <span className="h-1 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>

          {/* Route summary / editor toggle */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="font-mono-label text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                Route
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                {fromName} → {toName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRouteEditorOpen((open) => !open)}
              aria-expanded={routeEditorOpen}
              className="shrink-0 cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {routeEditorOpen ? 'Done' : 'Edit route'}
            </button>
          </div>

          {routeEditorOpen ? (
            <div className="border-y border-zinc-200/80 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex-1 space-y-2">
                  <label className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
                    <CircleDot className="h-4 w-4 shrink-0 text-[#f05a28]" />
                    <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                      From
                    </span>
                    <select
                      value={fromId}
                      onChange={(e) => onChangeFrom(e.target.value)}
                      className="min-w-0 flex-1 cursor-pointer bg-transparent text-xs font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                    >
                      {PLACES.map((p) => (
                        <option
                          key={p.id}
                          value={p.id}
                          className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                        >
                          {p.name} ({FLOORS[p.floor].label})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
                    <MapPin className="h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
                    <span className="font-mono-label text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                      To
                    </span>
                    <select
                      value={toId}
                      onChange={(e) => onChangeTo(e.target.value)}
                      className="min-w-0 flex-1 cursor-pointer bg-transparent text-xs font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
                    >
                      {PLACES.map((p) => (
                        <option
                          key={p.id}
                          value={p.id}
                          className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                        >
                          {p.name} ({FLOORS[p.floor].label})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleSwap}
                  title="Swap From and To"
                  aria-label="Swap start and destination"
                  className="inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 sm:h-[84px] sm:w-10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <ArrowUpDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {/* Active step */}
          <div className="border-t border-zinc-200/80 px-4 py-3.5 dark:border-zinc-800">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                Step {clampedIndex + 1} of {totalSteps}
              </span>
              <div className="flex items-center gap-1.5">
                {activeStep ? (
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {activeStep.floor}
                  </span>
                ) : null}
                {onReportStep && activeStep ? (
                  <button
                    type="button"
                    onClick={() => onReportStep(activeStep.id)}
                    aria-label="Report this step"
                    title="Report this step"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-600 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <Flag className="h-3 w-3" />
                    Report
                  </button>
                ) : null}
              </div>
            </div>

            {activeStep ? (
              <div className="mt-2.5 flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f05a28] text-white">
                  <StepIcon direction={activeStep.direction} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-zinc-950 dark:text-zinc-50">
                    {activeStep.instruction}
                  </p>
                  {activeStep.landmark ? (
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      Cue: {activeStep.landmark}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectStep(Math.max(0, clampedIndex - 1))}
                disabled={clampedIndex === 0}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (clampedIndex < totalSteps - 1) {
                    selectStep(clampedIndex + 1);
                  } else {
                    onBackToMap();
                  }
                }}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {clampedIndex < totalSteps - 1 ? (
                  <>
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                ) : (
                  'Done'
                )}
              </button>
              <button
                type="button"
                onClick={() => setStepsOpen((open) => !open)}
                aria-label="Show all steps"
                aria-expanded={stepsOpen}
                className="ml-auto inline-flex h-10 cursor-pointer items-center gap-1 rounded-xl px-2.5 text-[11px] font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <span className="hidden sm:inline">All steps</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    stepsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Collapsible full step list */}
          {stepsOpen ? (
            <div className="min-h-0 flex-1 overflow-y-auto border-t border-zinc-200/80 bg-zinc-50/60 p-2.5 dark:border-zinc-800 dark:bg-zinc-950/30">
              <div className="space-y-1.5">
                {route.steps.map((step, index) => {
                  const isActive = index === clampedIndex;
                  const isDone = index < clampedIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => selectStep(index)}
                      className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                        isActive
                          ? 'border-[#f05a28] bg-orange-50/70 dark:border-[#f05a28]/80 dark:bg-[#f05a28]/10'
                          : 'border-transparent bg-white/80 hover:border-zinc-200 hover:bg-white dark:bg-zinc-900/60 dark:hover:border-zinc-700'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-[#f05a28] text-white'
                            : isDone
                              ? 'bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                        }`}
                      >
                        <StepIcon direction={step.direction} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="font-mono-label block text-[9px] font-medium uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                          Step {index + 1} · {step.floor}
                        </span>
                        <span className="mt-0.5 block text-xs font-medium leading-snug text-zinc-800 dark:text-zinc-200">
                          {step.instruction}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>

      {/* Expanded full-screen map */}
      <AnimatePresence>
        {mapExpanded ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-white p-3 sm:p-4 dark:bg-[#0d0f13]"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono-label text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                  Route map
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {fromName} → {toName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMapExpanded(false)}
                aria-label="Close expanded map"
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>

            <div className="min-h-0 flex-1">
              <FloorMap
                fill
                activeFloor={activeFloor}
                onChangeFloor={setActiveFloor}
                routePath={route.path}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
