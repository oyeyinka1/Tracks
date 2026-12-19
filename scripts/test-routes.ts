import { PLACES } from '../src/data/graph.ts';
import { getRoute } from '../src/data/routes.ts';

let totalPairs = 0;
let passed = 0;
const failures: string[] = [];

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

console.log(`Checked ${totalPairs} place pairs: ${passed} passed, ${failures.length} failed.`);
if (failures.length > 0) {
  console.error('Failures:\n' + failures.join('\n'));
  process.exit(1);
}

const SAMPLES: [string, string][] = [
  ['entrance', 'lt1'],
  ['entrance', 'level-adviser'],
  ['entrance', 'dean'],
  ['canteen', 'dr-bashir-office'],
  ['slr1', 'hod-data-science'],
];

console.log('\n--- 5 Sample Routes ---');
for (const [fromId, toId] of SAMPLES) {
  const r = getRoute(fromId, toId);
  console.log(`\n${r.summary} (${r.distanceMeters} m, ~${r.durationMinutes} min, ${r.path.length} nodes)`);
  r.steps.forEach((step, idx) => {
    console.log(`  ${idx + 1}. [${step.floor}] ${step.instruction}${step.landmark ? ` (${step.landmark})` : ''}`);
  });
}
