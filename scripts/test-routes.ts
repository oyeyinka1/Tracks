import { PEOPLE, PLACES } from '../src/data/graph.ts';
import { getRoute } from '../src/data/routes.ts';

let totalPairs = 0;
let passed = 0;
const failures: string[] = [];

// 1. Check every pair of places
for (const from of PLACES) {
  for (const to of PLACES) {
    totalPairs++;
    try {
      const route = getRoute(from.id, to.id);
      if (!route.steps.length || !route.path.length) {
        failures.push(`${from.id} -> ${to.id}: empty steps or path`);
      } else {
        passed++;
      }
    } catch (err) {
      failures.push(`${from.id} -> ${to.id}: ${(err as Error).message}`);
    }
  }
}

// 2. Check every place is reachable from entrance
let entrancePlaceCount = 0;
for (const place of PLACES) {
  try {
    const r = getRoute('entrance', place.id);
    if (!r.steps.length) {
      failures.push(`entrance -> ${place.id}: empty steps`);
    } else {
      entrancePlaceCount++;
    }
  } catch (err) {
    failures.push(`entrance -> ${place.id}: ${(err as Error).message}`);
  }
}

// 3. Check every person's office is reachable from entrance
let peopleCount = 0;
for (const person of PEOPLE) {
  try {
    const r = getRoute('entrance', person.placeId);
    if (!r.steps.length) {
      failures.push(`entrance -> ${person.name} (${person.placeId}): empty steps`);
    } else {
      peopleCount++;
    }
  } catch (err) {
    failures.push(`entrance -> ${person.name} (${person.placeId}): ${(err as Error).message}`);
  }
}

console.log(`Checked ${totalPairs} place pairs: ${passed} passed, ${failures.length} failed.`);
console.log(`Reachable from entrance: ${entrancePlaceCount}/${PLACES.length} places, ${peopleCount}/${PEOPLE.length} people.`);

if (failures.length > 0) {
  console.error('Failures:\n' + failures.join('\n'));
  process.exit(1);
}

const SAMPLES: [string, string][] = [
  ['entrance', 'dr-bashir-office'],
  ['entrance', 'hod-data-science'],
  ['entrance', 'lt1'],
  ['entrance', 'level-adviser'],
  ['entrance', 'dean'],
];

console.log('\n--- Sample Routes ---');
for (const [fromId, toId] of SAMPLES) {
  const r = getRoute(fromId, toId);
  console.log(`\n${r.summary} (${r.distanceMeters} m, ~${r.durationMinutes} min, ${r.path.length} nodes)`);
  r.steps.forEach((step, idx) => {
    console.log(`  ${idx + 1}. [${step.floor}] ${step.instruction}${step.landmark ? ` (${step.landmark})` : ''}`);
  });
}
