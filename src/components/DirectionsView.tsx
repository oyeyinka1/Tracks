import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  CircleDot,
  CornerUpLeft,
  CornerUpRight,
  Flag,
  Home,
  MapPin,
  MoveDownRight,
  MoveUpRight,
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
  const route = getRoute(fromId, toId);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeFloor, setActiveFloor] = useState<FloorId>(
    route.path[0]?.floor ?? 'ground'
  );

  useEffect(() => {
    setActiveStepIndex(0);
    setActiveFloor(route.path[0]?.floor ?? 'ground');
  }, [fromId, toId]);

  const totalSteps = route.steps.length;
  const clampedIndex = Math.min(activeStepIndex, Math.max(0, totalSteps - 1));

  const selectStep = (index: number) => {
    setActiveStepIndex(index);
    const step = route.steps[index];
    if (step) {
      setActiveFloor(step.floorId);
    }
  };

  const handleSwap = () => {
    const prevFrom = fromId;
    onChangeFrom(toId);
    onChangeTo(prevFrom);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 pb-28 pt-8 sm:px-6 md:pb-16 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to map
          </button>
          {onBackToHome ? (
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </button>
          ) : null}
        </div>

        <div className="font-mono-label flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{route.distanceMeters} M</span>
          <span>{route.durationMinutes} MIN WALK</span>
        </div>
      </div>

      {/* From / To Picker */}
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1 space-y-2.5">
            <label className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <CircleDot className="h-4 w-4 shrink-0 text-[#f05a28]" />
              <span className="font-mono-label text-[11px] uppercase tracking-wider text-zinc-400">
                From
              </span>
              <select
                value={fromId}
                onChange={(e) => onChangeFrom(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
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

            <label className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <MapPin className="h-4 w-4 shrink-0 text-zinc-800 dark:text-zinc-200" />
              <span className="font-mono-label text-[11px] uppercase tracking-wider text-zinc-400">
                To
              </span>
              <select
                value={toId}
                onChange={(e) => onChangeTo(e.target.value)}
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-zinc-900 focus:outline-none dark:text-zinc-100"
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
            className="inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-100 sm:h-20 sm:w-11 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ArrowUpDown className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">{route.summary}</p>
      </div>

      {/* Live Floor Map with animated route & auto-zoom */}
      <div className="mt-5">
        <FloorMap
          activeFloor={activeFloor}
          onChangeFloor={setActiveFloor}
          routePath={route.path}
          compact
        />
      </div>

      {/* Step progress bar & Next/Back controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-label text-xs font-medium uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300">
            Step {clampedIndex + 1} of {totalSteps}
          </span>

          {onReportStep && route.steps[clampedIndex] ? (
            <button
              type="button"
              onClick={() => onReportStep(route.steps[clampedIndex].id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <Flag className="h-3.5 w-3.5" />
              Report this step
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectStep(Math.max(0, clampedIndex - 1))}
            disabled={clampedIndex === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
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
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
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
        </div>
      </div>

      {/* Step-by-step card list */}
      <div className="mt-4 space-y-3">
        {route.steps.map((step, index) => {
          const isActive = index === clampedIndex;
          const isDone = index < clampedIndex;
          return (
            <motion.button
              key={step.id}
              type="button"
              onClick={() => selectStep(index)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition ${
                isActive
                  ? 'border-[#f05a28] bg-orange-50/40 shadow-xs dark:border-[#f05a28]/80 dark:bg-[#f05a28]/10'
                  : isDone
                    ? 'border-zinc-200/70 bg-zinc-50/70 opacity-75 dark:border-zinc-800/70 dark:bg-zinc-900/40'
                    : 'border-zinc-200/90 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700'
              }`}
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isActive
                    ? 'bg-[#f05a28] text-white'
                    : isDone
                      ? 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                      : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                }`}
              >
                <StepIcon direction={step.direction} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.1em] text-zinc-500 dark:text-zinc-400">
                    Step {index + 1} of {totalSteps}
                  </span>
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {step.floor}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                  {step.instruction}
                </p>
                {step.landmark ? (
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Cue: {step.landmark}
                  </p>
                ) : null}
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
