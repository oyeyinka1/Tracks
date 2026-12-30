import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Flag, MapPin, X } from 'lucide-react';
import { FLOORS, PLACES, type FloorId, type GraphNode } from '../data/graph';
import { getRoute } from '../data/routes';
import { submitDirectionReport } from '../lib/reports';
import type { ReportContext, ReportIssueType } from '../types/reports';

interface ReportDirectionModalProps {
  open: boolean;
  context: ReportContext | null;
  onClose: () => void;
}

const FLOOR_IDS = Object.keys(FLOORS) as FloorId[];

const ISSUE_TYPES: { id: ReportIssueType; label: string }[] = [
  { id: 'not_found', label: "Couldn't find the next landmark" },
  { id: 'wrong_turn', label: 'Wrong turn' },
  { id: 'wrong_floor', label: 'Wrong floor, stairs, or door' },
  { id: 'moved_renamed', label: 'Place moved or renamed' },
  { id: 'other', label: 'Something else' },
];

interface MapPoint {
  x: number;
  y: number;
}

interface MapPinPickerProps {
  floorId: FloorId;
  onFloorChange: (floorId: FloorId) => void;
  routePath: GraphNode[];
  point: MapPoint | null;
  onPointChange: (point: MapPoint | null) => void;
}

function MapPinPicker({
  floorId,
  onFloorChange,
  routePath,
  point,
  onPointChange,
}: MapPinPickerProps) {
  const floor = FLOORS[floorId];

  const routeSegments = useMemo(() => {
    const segments: GraphNode[][] = [];
    let current: GraphNode[] = [];
    for (const node of routePath) {
      if (node.floor === floorId) {
        current.push(node);
      } else if (current.length > 0) {
        segments.push(current);
        current = [];
      }
    }
    if (current.length > 0) segments.push(current);
    return segments;
  }, [routePath, floorId]);

  const handleMapClick = (event: ReactMouseEvent<SVGRectElement>) => {
    const svg = event.currentTarget.ownerSVGElement;
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;

    const svgPoint = svg.createSVGPoint();
    svgPoint.x = event.clientX;
    svgPoint.y = event.clientY;
    const local = svgPoint.matrixTransform(ctm.inverse());

    onPointChange({
      x: Math.round(Math.min(Math.max(local.x, 0), floor.width)),
      y: Math.round(Math.min(Math.max(local.y, 0), floor.height)),
    });
  };

  return (
    <div>
      <div className="flex items-center gap-2">
        <label
          htmlFor="report-map-floor"
          className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400"
        >
          Floor
        </label>
        <select
          id="report-map-floor"
          value={floorId}
          onChange={(e) => onFloorChange(e.target.value as FloorId)}
          className="min-w-0 flex-1 cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-800 focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
        >
          {FLOOR_IDS.map((id) => (
            <option key={id} value={id}>
              {FLOORS[id].building} · {FLOORS[id].label}
            </option>
          ))}
        </select>
      </div>

      <svg
        viewBox={`0 0 ${floor.width} ${floor.height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`Tap where you got stuck on ${floor.building} ${floor.label}`}
        className="mt-2 h-[220px] w-full rounded-xl border border-zinc-200 bg-[#f7f4ec] dark:border-zinc-700 sm:h-[260px]"
      >
        <image
          href={floor.svg}
          x="0"
          y="0"
          width={floor.width}
          height={floor.height}
          preserveAspectRatio="xMidYMid meet"
        />

        {routeSegments.map((segment, index) =>
          segment.length > 1 ? (
            <polyline
              key={index}
              points={segment.map((node) => `${node.x},${node.y}`).join(' ')}
              fill="none"
              stroke="#f05a28"
              strokeWidth={Math.max(2, floor.width / 300)}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.65"
              pointerEvents="none"
            />
          ) : null
        )}

        <rect
          x="0"
          y="0"
          width={floor.width}
          height={floor.height}
          fill="transparent"
          className="cursor-crosshair"
          onClick={handleMapClick}
        />

        {point ? (
          <g pointerEvents="none" transform={`translate(${point.x} ${point.y})`}>
            <circle
              r={Math.max(10, floor.width / 70)}
              fill="#f05a28"
              fillOpacity="0.2"
            />
            <circle
              r={Math.max(5, floor.width / 160)}
              fill="#f05a28"
              stroke="#ffffff"
              strokeWidth={Math.max(1.5, floor.width / 400)}
            />
          </g>
        ) : null}
      </svg>

      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
        {point
          ? `Pin placed on ${floor.label}. Tap again to move it.`
          : 'Tap the spot where you got stuck, or skip this if you are not sure.'}
      </p>
    </div>
  );
}

export function ReportDirectionModal({
  open,
  context,
  onClose,
}: ReportDirectionModalProps) {
  const [selectedStepId, setSelectedStepId] = useState(context?.stepId ?? '__route__');
  const [issueType, setIssueType] = useState<ReportIssueType | null>(null);
  const [note, setNote] = useState('');
  const [mapFloor, setMapFloor] = useState<FloorId>('ground');
  const [mapPoint, setMapPoint] = useState<MapPoint | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const route = useMemo(
    () => (context ? getRoute(context.fromId, context.toId) : null),
    [context]
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !context || !route) return;

    const initialStep = context.stepId
      ? route.steps.find((step) => step.id === context.stepId)
      : undefined;

    setSelectedStepId(context.stepId ?? '__route__');
    setIssueType(null);
    setNote('');
    setMapFloor(initialStep?.floorId ?? route.path[0]?.floor ?? 'ground');
    setMapPoint(null);
    setSubmitting(false);
    setSubmitted(false);
    setError(null);
  }, [open, context?.fromId, context?.toId, context?.stepId, route]);

  if (!open || !context || !route) return null;

  const selectedStepIndex = route.steps.findIndex((step) => step.id === selectedStepId);
  const selectedStep = selectedStepIndex >= 0 ? route.steps[selectedStepIndex] : null;
  const fromName = PLACES.find((place) => place.id === context.fromId)?.name ?? context.fromId;
  const toName = PLACES.find((place) => place.id === context.toId)?.name ?? context.toId;

  const handleStepChange = (value: string) => {
    setSelectedStepId(value);
    const step = route.steps.find((candidate) => candidate.id === value);
    if (step) setMapFloor(step.floorId);
    setMapPoint(null);
  };

  const handleFloorChange = (nextFloor: FloorId) => {
    setMapFloor(nextFloor);
    setMapPoint(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!issueType) return;

    setError(null);
    setSubmitting(true);
    try {
      await submitDirectionReport({
        from_id: context.fromId,
        to_id: context.toId,
        route_summary: route.summary,
        step_id: selectedStep?.id ?? null,
        step_index: selectedStep ? selectedStepIndex : null,
        step_instruction: selectedStep?.instruction ?? null,
        floor_id: selectedStep?.floorId ?? null,
        issue_type: issueType,
        note: note.trim(),
        map_floor_id: mapPoint ? mapFloor : null,
        map_x: mapPoint?.x ?? null,
        map_y: mapPoint?.y ?? null,
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send the report. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-direction-title"
            className="flex max-h-[94svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-zinc-200 bg-white shadow-2xl sm:rounded-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 px-5 py-4 dark:border-zinc-800">
              <div>
                <h3
                  id="report-direction-title"
                  className="flex items-center gap-2 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50"
                >
                  <Flag className="h-4 w-4 text-[#f05a28]" />
                  Report a wrong direction
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Tell us what happened — you do not need to know the correct route.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close report form"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 py-4">
              {submitted ? (
                <div className="px-2 py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    Thanks — report received
                  </h4>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {selectedStep
                      ? `We saved your report for Step ${selectedStepIndex + 1}. We will review it and improve the directions.`
                      : 'We saved your report for this route. We will review it and improve the directions.'}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 cursor-pointer rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <p className="font-mono-label text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                      Route
                    </p>
                    <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {fromName} → {toName}
                    </p>

                    <label
                      htmlFor="report-step"
                      className="mt-3 block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Which step?
                    </label>
                    <select
                      id="report-step"
                      value={selectedStepId}
                      onChange={(event) => handleStepChange(event.target.value)}
                      className="mt-1 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-800 focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      <option value="__route__">Whole route / not sure</option>
                      {route.steps.map((step, index) => (
                        <option key={step.id} value={step.id}>
                          Step {index + 1}: {step.instruction}
                        </option>
                      ))}
                    </select>

                    {selectedStep ? (
                      <div className="mt-3 rounded-lg border border-[#f05a28]/25 bg-orange-50/50 px-3 py-2.5 dark:border-[#f05a28]/30 dark:bg-[#f05a28]/10">
                        <p className="text-xs font-medium leading-snug text-zinc-800 dark:text-zinc-200">
                          Step {selectedStepIndex + 1}: {selectedStep.instruction}
                        </p>
                        <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                          {selectedStep.floor}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  <fieldset>
                    <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      What went wrong?
                    </legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {ISSUE_TYPES.map((option) => {
                        const selected = issueType === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setIssueType(option.id)}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition ${
                              selected
                                ? 'border-[#f05a28] bg-orange-50 text-zinc-950 dark:border-[#f05a28]/80 dark:bg-[#f05a28]/10 dark:text-zinc-50'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/60'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <section>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          Where did it stop making sense?{' '}
                          <span className="font-normal text-zinc-400">(optional)</span>
                        </h4>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          Tap the spot on the map if you can. Otherwise skip it.
                        </p>
                      </div>
                      {mapPoint ? (
                        <button
                          type="button"
                          onClick={() => setMapPoint(null)}
                          className="shrink-0 cursor-pointer rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          Clear pin
                        </button>
                      ) : null}
                    </div>

                    <div className="mt-2">
                      <MapPinPicker
                        floorId={mapFloor}
                        onFloorChange={handleFloorChange}
                        routePath={route.path}
                        point={mapPoint}
                        onPointChange={setMapPoint}
                      />
                    </div>
                  </section>

                  <div>
                    <label
                      htmlFor="report-note"
                      className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                    >
                      What did you see?
                    </label>
                    <textarea
                      id="report-note"
                      required
                      rows={3}
                      maxLength={2000}
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="e.g. I went through Door 1 but there was no sign for Telecom Lab."
                      className="mt-2 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-600"
                    />
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      Describe what you saw — you do not need to know the correct route.
                    </p>
                  </div>

                  {error ? (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                    >
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={!issueType || !note.trim() || submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    <MapPin className="h-4 w-4" />
                    {submitting ? 'Sending report…' : 'Submit report'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
