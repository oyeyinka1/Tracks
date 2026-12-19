import { EDGES, FLOORS, NODES, PLACES, type FloorId, type GraphEdge, type GraphNode } from './graph';

export type StepDirection =
  | 'straight'
  | 'left'
  | 'right'
  | 'stairs-up'
  | 'stairs-down'
  | 'arrive';

export interface RouteStep {
  id: string;
  instruction: string;
  landmark: string;
  direction: StepDirection;
  floor: string;
  floorId: FloorId;
}

export interface CampusRoute {
  fromId: string;
  toId: string;
  distanceMeters: number;
  durationMinutes: number;
  summary: string;
  steps: RouteStep[];
  path: GraphNode[];
}

export const FEATURED_HERO_ROUTE = {
  fromId: 'entrance',
  toId: 'level-adviser',
  fromLabel: 'SICT Entrance',
  toLabel: 'Level Adviser’s Office (300L)',
};

const nodesById = new Map(NODES.map((n) => [n.id, n]));
const placesById = new Map(PLACES.map((p) => [p.id, p]));
const placesByNodeId = new Map(PLACES.map((p) => [p.nodeId, p]));

const adjacency = new Map<string, { edge: GraphEdge; node: GraphNode; cost: number }[]>();
for (const n of NODES) adjacency.set(n.id, []);
for (const edge of EDGES) {
  const a = nodesById.get(edge.a);
  const b = nodesById.get(edge.b);
  if (!a || !b) continue;
  const length = Math.hypot(a.x - b.x, a.y - b.y);
  const cost =
    edge.kind === 'stairs'
      ? 40
      : length + (edge.kind === 'door' ? 5 : 0);
  adjacency.get(a.id)?.push({ edge, node: b, cost });
  adjacency.get(b.id)?.push({ edge, node: a, cost });
}

function shortestPath(start: string, end: string) {
  const distances = new Map<string, number>([[start, 0]]);
  const previous = new Map<string, { id: string; edge: GraphEdge }>();
  const pending = new Set(NODES.map((n) => n.id));

  while (pending.size) {
    let current: string | undefined;
    let best = Infinity;
    for (const id of pending) {
      const d = distances.get(id) ?? Infinity;
      if (d < best) {
        best = d;
        current = id;
      }
    }
    if (!current || best === Infinity) break;
    pending.delete(current);
    if (current === end) break;

    for (const link of adjacency.get(current) ?? []) {
      const nextDist = distances.get(link.node.id) ?? Infinity;
      const candidate = best + link.cost;
      if (candidate < nextDist) {
        distances.set(link.node.id, candidate);
        previous.set(link.node.id, { id: current, edge: link.edge });
      }
    }
  }

  if (!distances.has(end)) return null;
  const pathIds = [end];
  const edges: GraphEdge[] = [];
  let cursor = end;
  while (cursor !== start) {
    const prev = previous.get(cursor);
    if (!prev) return null;
    edges.unshift(prev.edge);
    cursor = prev.id;
    pathIds.unshift(cursor);
  }
  return {
    nodes: pathIds.map((id) => nodesById.get(id)!),
    edges,
  };
}

function floorLabel(id: FloorId): string {
  const f = FLOORS[id];
  return f.building === 'SICT' ? f.label : `${f.label} (${f.building})`;
}

/**
 * Computes turn direction at `here` when moving `prev -> here -> next`.
 * Screen y points down, so positive cross product (hx*ny - hy*nx) = RIGHT,
 * negative = LEFT, near zero = straight.
 */
function turnDirection(prev: GraphNode, here: GraphNode, next: GraphNode): 'left' | 'right' | 'straight' {
  const hx = here.x - prev.x;
  const hy = here.y - prev.y;
  const nx = next.x - here.x;
  const ny = next.y - here.y;
  const hLen = Math.hypot(hx, hy);
  const nLen = Math.hypot(nx, ny);
  if (hLen < 1e-6 || nLen < 1e-6) return 'straight';

  const sinTheta = (hx * ny - hy * nx) / (hLen * nLen);
  if (Math.abs(sinTheta) < 0.28) return 'straight';
  return sinTheta > 0 ? 'right' : 'left';
}

export function getRoute(fromId: string, toId: string): CampusRoute {
  const from = placesById.get(fromId);
  const to = placesById.get(toId);
  if (!from || !to) {
    throw new Error(`Unknown place: ${!from ? fromId : toId}`);
  }

  const found = shortestPath(from.nodeId, to.nodeId);
  if (!found) {
    throw new Error(`No route from ${from.name} to ${to.name}`);
  }

  let distanceUnits = 0;
  let stairsCount = 0;
  for (let i = 0; i < found.edges.length; i++) {
    const edge = found.edges[i];
    if (edge.kind === 'stairs') {
      stairsCount++;
    } else {
      const a = found.nodes[i];
      const b = found.nodes[i + 1];
      distanceUnits += Math.hypot(a.x - b.x, a.y - b.y);
    }
  }

  const rawMeters = distanceUnits * 0.12;
  const distanceMeters = Math.round(rawMeters);
  const totalSeconds = rawMeters / 1.2 + stairsCount * 20;
  const durationMinutes =
    fromId === toId || (distanceMeters === 0 && stairsCount === 0)
      ? 0
      : Math.max(1, Math.round(totalSeconds / 60));

  const steps: RouteStep[] = [];
  let headingKnown = true;

  const append = (
    instruction: string,
    landmark: string,
    dir: StepDirection,
    floorId: FloorId
  ) => {
    steps.push({
      id: `step-${steps.length + 1}`,
      instruction,
      landmark,
      direction: dir,
      floor: floorLabel(floorId),
      floorId,
    });
  };

  for (let i = 0; i < found.edges.length; i++) {
    const edge = found.edges[i];
    const a = found.nodes[i];
    const b = found.nodes[i + 1];

    if (edge.kind === 'stairs') {
      const goingUp = FLOORS[b.floor].level > FLOORS[a.floor].level;
      const dirWord = goingUp ? 'up' : 'down';
      const stairName = a.label || b.label || 'the stairs';
      const targetFloor = FLOORS[b.floor];
      const buildingPhrase =
        targetFloor.building === 'SICT'
          ? 'of SICT'
          : `of the ${targetFloor.building}`;
      const sentence = `Take ${stairName} ${dirWord} to the ${targetFloor.label.toLowerCase()} ${buildingPhrase}.`;
      const prevStep = steps[steps.length - 1];
      if (prevStep && prevStep.direction !== 'arrive') {
        prevStep.instruction = `${prevStep.instruction} ${sentence}`;
        prevStep.direction = goingUp ? 'stairs-up' : 'stairs-down';
        prevStep.floor = `${floorLabel(a.floor)} → ${floorLabel(b.floor)}`;
        prevStep.floorId = b.floor;
      } else {
        append(
          sentence,
          `Head to ${floorLabel(b.floor)}`,
          goingUp ? 'stairs-up' : 'stairs-down',
          b.floor
        );
      }
      headingKnown = false;
      continue;
    }

    if (edge.kind === 'enter') {
      // Exiting the starting room onto a corridor/junction
      if (a.id === from.nodeId && b.id !== to.nodeId) {
        append(`Exit ${from.name} into the corridor.`, '', 'straight', b.floor);
        headingKnown = true;
        continue;
      }

      // Entering a stairwell node before a stairs edge
      if (b.type === 'stairs') {
        const prevNode = i > 0 ? found.nodes[i - 1] : undefined;
        const turn: 'left' | 'right' | 'straight' =
          headingKnown && prevNode && prevNode.floor === a.floor
            ? turnDirection(prevNode, a, b)
            : 'straight';
        if (turn === 'left' || turn === 'right') {
          append(`Turn ${turn} toward ${b.label || 'the stairs'}.`, edge.via ?? '', turn, b.floor);
        }
        continue;
      }

      // Entering the destination (or an intermediate named place)
      const place = placesByNodeId.get(b.id);
      if (!place) continue;
      let side = 'straight ahead';
      if (headingKnown && i > 0 && found.nodes[i - 1].floor === a.floor) {
        const turn = turnDirection(found.nodes[i - 1], a, b);
        if (turn === 'left') side = 'on your left';
        else if (turn === 'right') side = 'on your right';
      }
      append(`${place.name} is ${side}.`, place.cue, 'arrive', b.floor);
      continue;
    }

    if (edge.kind === 'door') {
      const doorName = b.label || a.label || 'the door';
      append(`Go through ${doorName}.`, edge.via ?? '', 'straight', b.floor);
      headingKnown = true;
      continue;
    }

    // Walkway edge
    const prevNode = i > 0 ? found.nodes[i - 1] : undefined;
    const turn: 'left' | 'right' | 'straight' =
      headingKnown && prevNode && prevNode.floor === a.floor
        ? turnDirection(prevNode, a, b)
        : 'straight';

    const prevEdge = i > 0 ? found.edges[i - 1] : undefined;
    const viaChanged = Boolean(
      edge.via && prevEdge?.via && edge.via !== prevEdge.via
    );

    if (turn === 'left' || turn === 'right') {
      append(`Turn ${turn}.`, edge.via ?? '', turn, b.floor);
    } else if (viaChanged && edge.via) {
      append(`Continue onto the ${edge.via}.`, '', 'straight', b.floor);
    } else if (
      steps.length > 0 &&
      steps[steps.length - 1].direction === 'straight' &&
      steps[steps.length - 1].floorId === b.floor
    ) {
      // Merge consecutive straight walkway edges
    } else {
      append('Follow the corridor.', edge.via ?? '', 'straight', b.floor);
    }
    headingKnown = true;
  }

  if (!steps.length) {
    append(`You are at ${to.name}.`, to.cue, 'arrive', to.floor);
  }

  return {
    fromId,
    toId,
    distanceMeters,
    durationMinutes,
    summary: `${from.name} to ${to.name}`,
    steps,
    path: found.nodes,
  };
}
