import { getPlaceById } from './places';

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
}

export interface CampusRoute {
  fromId: string;
  toId: string;
  distanceMeters: number;
  durationMinutes: number;
  summary: string;
  steps: RouteStep[];
}

export const FEATURED_HERO_ROUTE = {
  fromId: 'sict-entrance',
  toId: 'csc-level-adviser',
  fromLabel: 'SICT Entrance',
  toLabel: '100L CSC Level Adviser',
  distanceLabel: '140 M',
  timeLabel: '2 MIN WALK',
};

export const ROUTES: CampusRoute[] = [
  {
    fromId: 'sict-entrance',
    toId: 'csc-level-adviser',
    distanceMeters: 140,
    durationMinutes: 2,
    summary: 'Main foyer through Staircase A to RM 108 on the 1st Floor.',
    steps: [
      {
        id: 'step-1',
        instruction: 'Step inside the SICT Main Entrance and walk straight past the security desk.',
        landmark: 'Faculty notice wall on your left',
        direction: 'straight',
        floor: 'Ground Floor',
      },
      {
        id: 'step-2',
        instruction: 'Continue toward the central lobby and take Staircase A up one level.',
        landmark: 'Wide tiled stairwell beside the reception pillar',
        direction: 'stairs-up',
        floor: 'Ground → 1st Floor',
      },
      {
        id: 'step-3',
        instruction: 'At the 1st-floor landing, turn right onto the East Corridor.',
        landmark: 'Glass-cased CSC departmental notice board',
        direction: 'right',
        floor: '1st Floor',
      },
      {
        id: 'step-4',
        instruction: 'Walk straight past the waiting bench and Faculty Officer partition.',
        landmark: 'Room numbers 104 and 106 on your right',
        direction: 'straight',
        floor: '1st Floor',
      },
      {
        id: 'step-5',
        instruction: 'Arrive at RM 108 — 100L CSC Level Adviser Office on the right.',
        landmark: 'Black nameplate beside the door',
        direction: 'arrive',
        floor: '1st Floor',
      },
    ],
  },
  {
    fromId: 'sict-entrance',
    toId: 'deans-office',
    distanceMeters: 185,
    durationMinutes: 3,
    summary: 'Main foyer up Staircase A to the 2nd-floor Admin Wing.',
    steps: [
      {
        id: 'step-1',
        instruction: 'Enter through the SICT Main Entrance and head straight to the central lobby.',
        landmark: 'Main faculty directory signboard',
        direction: 'straight',
        floor: 'Ground Floor',
      },
      {
        id: 'step-2',
        instruction: 'Climb Staircase A all the way up to the 2nd-floor landing.',
        landmark: 'Two full flights past the 1st-floor Admin Wing',
        direction: 'stairs-up',
        floor: 'Ground → 2nd Floor',
      },
      {
        id: 'step-3',
        instruction: 'Turn left at the top landing toward the glass double doors.',
        landmark: 'SICT Crest plaque on the wall',
        direction: 'left',
        floor: '2nd Floor',
      },
      {
        id: 'step-4',
        instruction: "Arrive at ADM 201 — Dean's Office reception and secretary counter.",
        landmark: 'Waiting area chairs outside the glass door',
        direction: 'arrive',
        floor: '2nd Floor',
      },
    ],
  },
  {
    fromId: 'sict-entrance',
    toId: 'slr-1',
    distanceMeters: 95,
    durationMinutes: 1,
    summary: 'Quick ground-floor walk to the Lecture Block.',
    steps: [
      {
        id: 'step-1',
        instruction: 'From the SICT Main Entrance, turn left along the ground-floor veranda.',
        landmark: 'Covered walkway overlooking the front lawn',
        direction: 'left',
        floor: 'Ground Floor',
      },
      {
        id: 'step-2',
        instruction: 'Walk straight past the first corridor junction into the Lecture Block.',
        landmark: 'Blue directional sign reading SLR 1–4',
        direction: 'straight',
        floor: 'Ground Floor',
      },
      {
        id: 'step-3',
        instruction: 'Arrive at SLR 1 — first double-door lecture room on your right.',
        landmark: 'Room plate SLR-01 above the frame',
        direction: 'arrive',
        floor: 'Ground Floor',
      },
    ],
  },
  {
    fromId: 'sict-entrance',
    toId: 'sict-canteen',
    distanceMeters: 120,
    durationMinutes: 2,
    summary: 'Through the ground lobby straight out to the Central Quad.',
    steps: [
      {
        id: 'step-1',
        instruction: 'Walk straight through the SICT Main Entrance lobby toward the back exit.',
        landmark: 'Past Staircase A on your left',
        direction: 'straight',
        floor: 'Ground Floor',
      },
      {
        id: 'step-2',
        instruction: 'Exit onto the open Central Quad walkway and angle slightly right.',
        landmark: 'Shaded trees and concrete seating benches',
        direction: 'right',
        floor: 'Ground Floor',
      },
      {
        id: 'step-3',
        instruction: 'Arrive at the SICT Courtyard Canteen & Print Stand.',
        landmark: 'Photocopy kiosk next to the food counter',
        direction: 'arrive',
        floor: 'Ground Floor',
      },
    ],
  },
  {
    fromId: 'sict-entrance',
    toId: 'ground-toilets',
    distanceMeters: 85,
    durationMinutes: 1,
    summary: 'Straight down the ground lobby and left by Staircase B.',
    steps: [
      {
        id: 'step-1',
        instruction: 'Enter the SICT Main Entrance and walk down the central corridor.',
        landmark: 'Keep Staircase A behind you',
        direction: 'straight',
        floor: 'Ground Floor',
      },
      {
        id: 'step-2',
        instruction: 'Turn left at Staircase B toward the side exit passage.',
        landmark: 'Fire extinguisher mounted on the corner pillar',
        direction: 'left',
        floor: 'Ground Floor',
      },
      {
        id: 'step-3',
        instruction: 'Arrive at the Ground Floor Restrooms on the left side of the passage.',
        landmark: 'WC-G signage on the wall',
        direction: 'arrive',
        floor: 'Ground Floor',
      },
    ],
  },
];

function parseFloorRank(floor: string): number {
  if (floor.startsWith('2nd')) return 2;
  if (floor.startsWith('1st')) return 1;
  return 0;
}

export function getRoute(fromId: string, toId: string): CampusRoute {
  if (fromId === toId) {
    const place = getPlaceById(toId);
    return {
      fromId,
      toId,
      distanceMeters: 0,
      durationMinutes: 0,
      summary: `You are already at ${place?.shortName ?? 'your destination'}.`,
      steps: [
        {
          id: 'same-1',
          instruction: `You are currently at ${place?.name ?? 'this location'}.`,
          landmark: place?.landmarkCue ?? 'Look around for the room plate.',
          direction: 'arrive',
          floor: place?.floor ?? 'Ground Floor',
        },
      ],
    };
  }

  const exact = ROUTES.find((r) => r.fromId === fromId && r.toId === toId);
  if (exact) return exact;

  const fromPlace = getPlaceById(fromId);
  const toPlace = getPlaceById(toId);
  const fromRank = parseFloorRank(fromPlace?.floor ?? 'Ground Floor');
  const toRank = parseFloorRank(toPlace?.floor ?? 'Ground Floor');
  const floorDiff = toRank - fromRank;

  const steps: RouteStep[] = [
    {
      id: 'gen-1',
      instruction: `Start at ${fromPlace?.shortName ?? 'your starting point'} and head toward the central corridor.`,
      landmark: fromPlace?.wing ? `Leaving ${fromPlace.wing}` : 'Follow the corridor floor markers',
      direction: 'straight',
      floor: fromPlace?.floor ?? 'Ground Floor',
    },
  ];

  if (floorDiff > 0) {
    steps.push({
      id: 'gen-stairs-up',
      instruction: `Take Staircase A up ${floorDiff === 1 ? 'one floor' : 'two floors'} to the ${toPlace?.floor}.`,
      landmark: 'Central stairwell near the Admin landing',
      direction: 'stairs-up',
      floor: `${fromPlace?.floor ?? 'Ground'} → ${toPlace?.floor ?? 'Upper'}`,
    });
  } else if (floorDiff < 0) {
    steps.push({
      id: 'gen-stairs-down',
      instruction: `Walk to Staircase A and head down to the ${toPlace?.floor}.`,
      landmark: 'Exit onto the main stairwell landing',
      direction: 'stairs-down',
      floor: `${fromPlace?.floor ?? 'Upper'} → ${toPlace?.floor ?? 'Lower'}`,
    });
  } else {
    steps.push({
      id: 'gen-same-floor',
      instruction: `Stay on the ${toPlace?.floor ?? 'same floor'} and follow the corridor toward ${toPlace?.wing ?? 'the target wing'}.`,
      landmark: 'Look for directional wing plaques above junctions',
      direction: 'right',
      floor: toPlace?.floor ?? 'Ground Floor',
    });
  }

  steps.push({
    id: 'gen-wing',
    instruction: `Enter the ${toPlace?.wing ?? 'target wing'} corridor and check room plates on both sides.`,
    landmark: `Look for ${toPlace?.roomCode ?? 'the room plate'}`,
    direction: 'straight',
    floor: toPlace?.floor ?? 'Ground Floor',
  });

  steps.push({
    id: 'gen-arrive',
    instruction: `Arrive at ${toPlace?.name ?? 'your destination'}.`,
    landmark: toPlace?.landmarkCue ?? 'Destination reached.',
    direction: 'arrive',
    floor: toPlace?.floor ?? 'Ground Floor',
  });

  const distanceMeters = 90 + Math.abs(floorDiff) * 45 + (toPlace?.wing === fromPlace?.wing ? 0 : 40);
  const durationMinutes = Math.max(1, Math.round(distanceMeters / 65));

  return {
    fromId,
    toId,
    distanceMeters,
    durationMinutes,
    summary: `Walk from ${fromPlace?.shortName ?? 'Start'} to ${toPlace?.shortName ?? 'Destination'} (${toPlace?.floor ?? ''}).`,
    steps,
  };
}
