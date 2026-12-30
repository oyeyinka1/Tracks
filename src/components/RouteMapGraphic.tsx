import { motion } from 'framer-motion';
import { FLOORS, type GraphNode } from '../data/graph';
import type { CampusRoute } from '../data/routes';

interface RouteMapGraphicProps {
  route: CampusRoute;
  focusRoute?: boolean;
  className?: string;
}

const GROUND = FLOORS.ground;

function splitGroundSegments(path: GraphNode[]): GraphNode[][] {
  const segments: GraphNode[][] = [];
  let current: GraphNode[] = [];

  for (const node of path) {
    if (node.floor === 'ground') {
      current.push(node);
    } else if (current.length > 0) {
      segments.push(current);
      current = [];
    }
  }
  if (current.length > 0) segments.push(current);
  return segments;
}

function computeFocusViewBox(segments: GraphNode[][]): string {
  const nodes = segments.flat();
  if (nodes.length === 0) {
    return `0 0 ${GROUND.width} ${GROUND.height}`;
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const node of nodes) {
    minX = Math.min(minX, node.x);
    minY = Math.min(minY, node.y);
    maxX = Math.max(maxX, node.x);
    maxY = Math.max(maxY, node.y);
  }

  const spanX = Math.max(240, maxX - minX);
  const spanY = Math.max(180, maxY - minY);
  const padX = Math.max(90, spanX * 0.3);
  const padY = Math.max(75, spanY * 0.35);

  const vx = Math.max(0, minX - padX);
  const vy = Math.max(0, minY - padY);
  const vw = Math.min(GROUND.width - vx, spanX + padX * 2);
  const vh = Math.min(GROUND.height - vy, spanY + padY * 2);

  return `${vx} ${vy} ${vw} ${vh}`;
}

export function RouteMapGraphic({
  route,
  focusRoute = false,
  className = '',
}: RouteMapGraphicProps) {
  const segments = splitGroundSegments(route.path);
  const groundNodes = segments.flat();
  const startNode = groundNodes[0];
  const endNode = groundNodes[groundNodes.length - 1];
  const viewBox = focusRoute
    ? computeFocusViewBox(segments)
    : `0 0 ${GROUND.width} ${GROUND.height}`;

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio={focusRoute ? 'xMidYMid meet' : 'xMidYMid slice'}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <image
          href={GROUND.svg}
          x={0}
          y={0}
          width={GROUND.width}
          height={GROUND.height}
          className="opacity-90 dark:hidden"
        />
        <image
          href="/maps/ground-dark.svg"
          x={0}
          y={0}
          width={GROUND.width}
          height={GROUND.height}
          className="hidden opacity-35 dark:block"
        />
      </svg>

      <svg
        viewBox={viewBox}
        preserveAspectRatio={focusRoute ? 'xMidYMid meet' : 'xMidYMid slice'}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >

      {segments.map((segment, segmentIndex) => {
        if (segment.length < 2) return null;
        const points = segment.map((node) => `${node.x},${node.y}`).join(' ');
        const key = `${route.fromId}-${route.toId}-${segmentIndex}-${points}`;

        return (
          <g key={key}>
            <motion.polyline
              points={points}
              fill="none"
              stroke="#f05a28"
              strokeOpacity={0.16}
              strokeWidth={18}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.polyline
              points={points}
              fill="none"
              stroke="#f05a28"
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </g>
        );
      })}

      {startNode ? (
        <g transform={`translate(${startNode.x}, ${startNode.y})`}>
          <circle r={28} fill="#f05a28" className="hero-map-pulse-start" />
          <circle r={11} fill="#f05a28" stroke="#ffffff" strokeWidth={3} />
        </g>
      ) : null}

      {endNode ? (
        <g transform={`translate(${endNode.x}, ${endNode.y})`}>
          <circle r={24} fill="#18181b" className="hero-map-pulse-end" />
          <circle r={10} fill="#18181b" stroke="#ffffff" strokeWidth={3} />
          <circle r={3.8} fill="#f05a28" />
        </g>
      ) : null}
      </svg>
    </div>
  );
}
