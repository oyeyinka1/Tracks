import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bug, Layers, Maximize2, RotateCcw } from 'lucide-react';
import {
  EDGES,
  FLOORS,
  NODES,
  PLACES,
  type FloorId,
  type GraphNode,
  type Place,
} from '../data/graph';

interface FloorMapProps {
  activeFloor: FloorId;
  onChangeFloor: (floor: FloorId) => void;
  routePath?: GraphNode[];
  selectedPlaceId?: string | null;
  onSelectPlace?: (place: Place) => void;
  compact?: boolean;
  fill?: boolean;
  frameless?: boolean;
  hideHeader?: boolean;
  hideRouteFloors?: boolean;
}

const FLOOR_IDS = Object.keys(FLOORS) as FloorId[];
const BUILDINGS = Array.from(new Set(FLOOR_IDS.map((id) => FLOORS[id].building)));
const nodesById = new Map(NODES.map((n) => [n.id, n]));

const EDGE_COLORS: Record<string, string> = {
  walk: '#3b82f6',
  door: '#a855f7',
  enter: '#10b981',
  stairs: '#f59e0b',
};

export function FloorMap({
  activeFloor,
  onChangeFloor,
  routePath,
  selectedPlaceId,
  onSelectPlace,
  compact = false,
  fill = false,
  frameless = false,
  hideHeader = false,
  hideRouteFloors = false,
}: FloorMapProps) {
  const [zoomToRoute, setZoomToRoute] = useState(true);
  const [missingSvgFloors, setMissingSvgFloors] = useState<Record<string, boolean>>({});
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);

  const isDebug = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('debug') === '1';
  }, []);

  const floor = FLOORS[activeFloor];
  const activeBuilding = floor.building;
  const floorsInBuilding = useMemo(
    () =>
      FLOOR_IDS.filter((id) => FLOORS[id].building === activeBuilding).sort(
        (a, b) => FLOORS[a].level - FLOORS[b].level
      ),
    [activeBuilding]
  );

  // Reset zoom-to-route whenever routePath changes
  useEffect(() => {
    if (routePath && routePath.length > 0) {
      setZoomToRoute(true);
    }
  }, [routePath]);

  const floorRouteNodes = useMemo(
    () => (routePath ?? []).filter((n) => n.floor === activeFloor),
    [routePath, activeFloor]
  );

  // Split route into contiguous segments on the active floor
  const floorRouteSegments = useMemo(() => {
    if (!routePath?.length) return [];
    const segments: GraphNode[][] = [];
    let current: GraphNode[] = [];
    for (const node of routePath) {
      if (node.floor === activeFloor) {
        current.push(node);
      } else if (current.length > 0) {
        segments.push(current);
        current = [];
      }
    }
    if (current.length > 0) segments.push(current);
    return segments;
  }, [routePath, activeFloor]);

  // Floors touched by the route (in order of visit)
  const routeFloors = useMemo(() => {
    if (!routePath?.length) return [];
    const seen: FloorId[] = [];
    for (const n of routePath) {
      if (!seen.includes(n.floor)) seen.push(n.floor);
    }
    return seen;
  }, [routePath]);

  // Compute viewBox: zoom to fit route on active floor when enabled
  const viewBox = useMemo(() => {
    if (!zoomToRoute || floorRouteNodes.length === 0) {
      return `0 0 ${floor.width} ${floor.height}`;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const n of floorRouteNodes) {
      if (n.x < minX) minX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.x > maxX) maxX = n.x;
      if (n.y > maxY) maxY = n.y;
    }

    const spanX = Math.max(120, maxX - minX);
    const spanY = Math.max(90, maxY - minY);
    const padX = Math.max(70, spanX * 0.28);
    const padY = Math.max(55, spanY * 0.28);

    const vx = Math.max(0, minX - padX);
    const vy = Math.max(0, minY - padY);
    const vw = Math.min(floor.width - vx, maxX - minX + padX * 2);
    const vh = Math.min(floor.height - vy, maxY - minY + padY * 2);

    return `${vx.toFixed(1)} ${vy.toFixed(1)} ${Math.max(140, vw).toFixed(1)} ${Math.max(100, vh).toFixed(1)}`;
  }, [zoomToRoute, floorRouteNodes, floor.width, floor.height]);

  const floorPlaces = useMemo(
    () =>
      PLACES.filter((p) => p.floor === activeFloor)
        .map((p) => ({ place: p, node: nodesById.get(p.nodeId) }))
        .filter((item): item is { place: Place; node: GraphNode } => Boolean(item.node)),
    [activeFloor]
  );

  const floorNodes = useMemo(
    () => NODES.filter((n) => n.floor === activeFloor),
    [activeFloor]
  );

  const floorEdges = useMemo(
    () =>
      EDGES.map((edge) => ({
        edge,
        a: nodesById.get(edge.a),
        b: nodesById.get(edge.b),
      })).filter(
        (item): item is { edge: (typeof EDGES)[number]; a: GraphNode; b: GraphNode } =>
          Boolean(item.a && item.b && (item.a.floor === activeFloor || item.b.floor === activeFloor))
      ),
    [activeFloor]
  );

  const routeStartNode = routePath?.[0];
  const routeEndNode = routePath?.[routePath.length - 1];
  const svgMissing = Boolean(missingSvgFloors[activeFloor]);

  // Scale marker sizes relative to floor SVG dimensions so pins stay crisp on smaller viewBoxes
  const markerScale = Math.max(0.45, Math.min(1, floor.width / 1000));

  const handleSelectBuilding = (building: string) => {
    const candidates = FLOOR_IDS.filter((id) => FLOORS[id].building === building).sort(
      (a, b) => FLOORS[a].level - FLOORS[b].level
    );
    const onRouteInBuilding = candidates.find((id) => routeFloors.includes(id));
    onChangeFloor(onRouteInBuilding ?? candidates[0]);
  };

  return (
    <div
      className={
        fill
          ? `flex h-full w-full flex-col overflow-hidden ${
              frameless
                ? ''
                : 'rounded-3xl border border-zinc-200/90 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60'
            }`
          : 'overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60'
      }
    >
      {/* Header & Building / Floor Switcher */}
      {!hideHeader ? (
      <div className="flex flex-col gap-2.5 border-b border-zinc-200/80 bg-white/90 px-4 py-3 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#f05a28]" />
            <span className="font-mono-label text-xs font-medium uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-200">
              {floor.building === 'SICT' ? floor.label : `${floor.building} · ${floor.label}`}
            </span>
            {isDebug ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                <Bug className="h-3 w-3" />
                DEBUG
              </span>
            ) : null}
          </div>

          {floorRouteNodes.length > 0 ? (
            <button
              type="button"
              onClick={() => setZoomToRoute((z) => !z)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              title={zoomToRoute ? 'Show full floor' : 'Zoom to fit route'}
            >
              {zoomToRoute ? (
                <>
                  <RotateCcw className="h-3 w-3" />
                  Full floor
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3" />
                  Fit route
                </>
              )}
            </button>
          ) : null}
        </div>

        {/* Building switcher + Floor switcher inside the selected building */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {BUILDINGS.map((building) => {
              const isSelected = building === activeBuilding;
              const hasRoute = routeFloors.some(
                (fId) => FLOORS[fId].building === building
              );
              return (
                <button
                  key={building}
                  type="button"
                  onClick={() => handleSelectBuilding(building)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                    isSelected
                      ? 'bg-zinc-950 text-white shadow-xs dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {hasRoute ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
                  ) : null}
                  <span>{building}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-950">
            {floorsInBuilding.map((fId) => {
              const f = FLOORS[fId];
              const isSelected = activeFloor === fId;
              const onRoute = routeFloors.includes(fId);
              return (
                <button
                  key={fId}
                  type="button"
                  onClick={() => onChangeFloor(fId)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {onRoute ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f05a28]" />
                  ) : null}
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      ) : null}

      {/* Interactive SVG Canvas */}
      <div
        className={`relative w-full overflow-hidden bg-[#f7f4ec] dark:bg-[#14171d] ${
          fill
            ? 'min-h-0 flex-1'
            : compact
              ? 'h-[280px] sm:h-[340px]'
              : 'h-[380px] sm:h-[480px]'
        }`}
      >
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full select-none"
          role="img"
          aria-label={`${floor.building} ${floor.label} map`}
        >
          {/* Floor Plan SVG or graceful fallback blueprint */}
          {!svgMissing ? (
            <image
              href={floor.svg}
              x={0}
              y={0}
              width={floor.width}
              height={floor.height}
              onError={() =>
                setMissingSvgFloors((prev) => ({ ...prev, [activeFloor]: true }))
              }
            />
          ) : (
            <g>
              <rect
                x={0}
                y={0}
                width={floor.width}
                height={floor.height}
                fill="#f7f4ec"
              />
              <rect
                x={8}
                y={8}
                width={floor.width - 16}
                height={floor.height - 16}
                rx={8}
                fill="none"
                stroke="#3b3b5c"
                strokeWidth={1.5}
                strokeDasharray="6 4"
              />
              <text
                x={floor.width / 2}
                y={28}
                textAnchor="middle"
                fontSize={11}
                fill="#6b6b85"
                fontFamily="ui-monospace, monospace"
              >
                {floor.building} · {floor.label} (SVG drawing pending — pins &amp; routes active)
              </text>
            </g>
          )}

          {/* Debug Layer: all nodes and edges on current floor */}
          {isDebug ? (
            <g>
              {floorEdges.map(({ edge, a, b }, idx) => {
                const sameFloor = a.floor === activeFloor && b.floor === activeFloor;
                if (!sameFloor) return null;
                return (
                  <line
                    key={`${edge.a}-${edge.b}-${idx}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={EDGE_COLORS[edge.kind] ?? '#64748b'}
                    strokeWidth={2 * markerScale}
                    strokeOpacity={0.65}
                  />
                );
              })}
              {floorNodes.map((node) => (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-crosshair"
                >
                  <circle
                    r={5 * markerScale}
                    fill={node.type === 'stairs' ? '#f59e0b' : '#18181b'}
                    stroke="#ffffff"
                    strokeWidth={1.2 * markerScale}
                  />
                </g>
              ))}
            </g>
          ) : null}

          {/* Animated Route Polyline(s) on this floor */}
          {floorRouteSegments.map((segment, segIdx) => {
            if (segment.length < 2) return null;
            const points = segment.map((n) => `${n.x},${n.y}`).join(' ');
            const key = `${activeFloor}-${segIdx}-${points}`;
            return (
              <g key={key}>
                <motion.polyline
                  points={points}
                  fill="none"
                  stroke="#f05a28"
                  strokeOpacity={0.22}
                  strokeWidth={11 * markerScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.polyline
                  points={points}
                  fill="none"
                  stroke="#f05a28"
                  strokeWidth={4 * markerScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </g>
            );
          })}

          {/* Place Pins (only shown when not in debug mode or always clickable) */}
          {floorPlaces.map(({ place, node }) => {
            const isSelected = selectedPlaceId === place.id;
            const isRouteEnd = routeEndNode?.id === node.id;
            const isRouteStart = routeStartNode?.id === node.id;
            if (isRouteEnd || isRouteStart) return null;

            return (
              <g
                key={place.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onSelectPlace?.(place)}
                className="cursor-pointer"
              >
                <circle
                  r={(isSelected ? 10 : 7) * markerScale}
                  fill={isSelected ? '#f05a28' : '#18181b'}
                  fillOpacity={isSelected ? 0.22 : 0.12}
                />
                <circle
                  r={(isSelected ? 6 : 4.5) * markerScale}
                  fill={isSelected ? '#f05a28' : '#ffffff'}
                  stroke={isSelected ? '#ffffff' : '#18181b'}
                  strokeWidth={1.6 * markerScale}
                  strokeDasharray={!place.confirmed ? '2 1.5' : undefined}
                />
                <title>
                  {place.name}
                  {!place.confirmed ? ' (position to confirm)' : ''}
                </title>
              </g>
            );
          })}

          {/* Pulsing Start Marker on active floor */}
          {routeStartNode && routeStartNode.floor === activeFloor ? (
            <g transform={`translate(${routeStartNode.x}, ${routeStartNode.y})`}>
              <motion.circle
                r={18 * markerScale}
                fill="#f05a28"
                animate={{ scale: [0.7, 1.45, 0.7], opacity: [0.3, 0.05, 0.3] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle r={8.5 * markerScale} fill="#f05a28" stroke="#ffffff" strokeWidth={2 * markerScale} />
            </g>
          ) : null}

          {/* Destination Marker on active floor */}
          {routeEndNode && routeEndNode.floor === activeFloor ? (
            <g transform={`translate(${routeEndNode.x}, ${routeEndNode.y})`}>
              <motion.circle
                r={16 * markerScale}
                fill="#18181b"
                animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.2, 0.04, 0.2] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle r={8 * markerScale} fill="#18181b" stroke="#ffffff" strokeWidth={2 * markerScale} />
              <circle r={3 * markerScale} fill="#f05a28" />
            </g>
          ) : null}

          {/* Stairway transfer badge when route crosses floors */}
          {floorRouteNodes
            .filter((n) => n.type === 'stairs')
            .map((stairNode) => (
              <g
                key={`stair-${stairNode.id}`}
                transform={`translate(${stairNode.x}, ${stairNode.y})`}
              >
                <circle
                  r={7.5 * markerScale}
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth={1.8 * markerScale}
                />
              </g>
            ))}
        </svg>

        {/* Debug node hover readout */}
        {isDebug && hoveredNode ? (
          <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-xl border border-zinc-300 bg-white/95 px-3 py-2 font-mono text-[11px] text-zinc-900 shadow-md dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100">
            <span className="font-semibold text-[#f05a28]">{hoveredNode.id}</span> ·{' '}
            <span>{hoveredNode.type}</span> · ({hoveredNode.x}, {hoveredNode.y})
            {hoveredNode.label ? ` · "${hoveredNode.label}"` : ''}
          </div>
        ) : null}

        {/* Multi-floor route indicator */}
        {!hideRouteFloors && routeFloors.length > 1 ? (
          <div className="absolute bottom-3 right-3 z-20 flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-1.5 text-[11px] shadow-sm backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/95">
            <span className="font-mono-label text-zinc-500 dark:text-zinc-400">
              Route floors:
            </span>
            {routeFloors.map((fId, idx) => (
              <span key={fId} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onChangeFloor(fId)}
                  className={`cursor-pointer rounded px-1.5 py-0.5 font-medium transition ${
                    activeFloor === fId
                      ? 'bg-[#f05a28] text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {FLOORS[fId].label}
                </button>
                {idx < routeFloors.length - 1 ? (
                  <span className="text-zinc-400">→</span>
                ) : null}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
