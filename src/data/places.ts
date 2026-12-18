export type PlaceCategory =
  | 'entrance'
  | 'adviser'
  | 'admin'
  | 'hod'
  | 'lecture'
  | 'amenity'
  | 'lab';

export interface Place {
  id: string;
  name: string;
  shortName: string;
  category: PlaceCategory;
  floor: string;
  wing: string;
  roomCode: string;
  landmarkCue: string;
  hours?: string;
  tags: string[];
  svgNodeId: string;
}

export interface QuickChip {
  id: string;
  label: string;
  category?: PlaceCategory;
  placeId?: string;
}

export interface LecturerEntry {
  id: string;
  name: string;
  role: string;
  department: string;
  officePlaceId: string;
  roomLabel: string;
  floor: string;
  officeHours: string;
}

export const QUICK_CHIPS: QuickChip[] = [
  { id: 'level-adviser', label: 'Level Adviser', category: 'adviser' },
  { id: 'deans-office', label: "Dean's Office", placeId: 'deans-office' },
  { id: 'hods', label: 'HODs', category: 'hod' },
  { id: 'slr', label: 'SLR 1-4', category: 'lecture' },
  { id: 'canteen', label: 'Canteen', placeId: 'sict-canteen' },
  { id: 'toilets', label: 'Toilets', category: 'amenity' },
];

export const PLACES: Place[] = [
  {
    id: 'sict-entrance',
    name: 'SICT Main Entrance',
    shortName: 'SICT Entrance',
    category: 'entrance',
    floor: 'Ground Floor',
    wing: 'South Forecourt',
    roomCode: 'GATE-01',
    landmarkCue: 'Main covered lobby facing the shuttle drop-off and faculty signboard.',
    hours: 'Open 6:30 AM – 8:00 PM',
    tags: ['start', 'entrance', 'gate', 'lobby', 'foyer', 'shuttle'],
    svgNodeId: 'sict-node-entrance',
  },
  {
    id: 'shuttle-drop',
    name: 'Shuttle Drop-off & Car Park',
    shortName: 'Shuttle Bay',
    category: 'entrance',
    floor: 'Ground Floor',
    wing: 'Outer Forecourt',
    roomCode: 'EXT-01',
    landmarkCue: 'Paved bay directly opposite the SICT main steps.',
    tags: ['bus', 'shuttle', 'car park', 'drop off', 'outside'],
    svgNodeId: 'sict-node-shuttle',
  },
  {
    id: 'csc-level-adviser',
    name: '100L CSC Level Adviser Office',
    shortName: 'CSC Level Adviser',
    category: 'adviser',
    floor: '1st Floor',
    wing: 'East Corridor',
    roomCode: 'RM 108',
    landmarkCue: 'Second door on the right after the central staircase notice board.',
    hours: 'Mon–Fri, 10:00 AM – 2:00 PM',
    tags: ['level adviser', 'csc', '100l', 'course form', 'registration', 'adviser'],
    svgNodeId: 'sict-node-rm108',
  },
  {
    id: 'ift-level-adviser',
    name: '100L IFT Level Adviser Office',
    shortName: 'IFT Level Adviser',
    category: 'adviser',
    floor: '1st Floor',
    wing: 'East Corridor',
    roomCode: 'RM 112',
    landmarkCue: 'Two doors past RM 108 along the East Corridor.',
    hours: 'Mon–Thu, 10:30 AM – 2:30 PM',
    tags: ['level adviser', 'ift', 'information technology', '100l', 'adviser'],
    svgNodeId: 'sict-node-rm112',
  },
  {
    id: 'cyb-level-adviser',
    name: '100L CYB Level Adviser Office',
    shortName: 'CYB Level Adviser',
    category: 'adviser',
    floor: '1st Floor',
    wing: 'North Wing',
    roomCode: 'RM 116',
    landmarkCue: 'Opposite the 1st-floor student notice wall.',
    hours: 'Mon–Fri, 9:30 AM – 1:30 PM',
    tags: ['level adviser', 'cyb', 'cyber security', '100l', 'adviser'],
    svgNodeId: 'sict-node-rm116',
  },
  {
    id: 'deans-office',
    name: "Dean's Office, SICT",
    shortName: "Dean's Office",
    category: 'admin',
    floor: '2nd Floor',
    wing: 'Admin Wing',
    roomCode: 'ADM 201',
    landmarkCue: 'Glass double doors at the top of Staircase A beside the Faculty Secretary desk.',
    hours: 'Mon–Fri, 9:00 AM – 3:30 PM',
    tags: ['dean', 'deans office', 'admin', 'stamp', 'clearance', 'secretary'],
    svgNodeId: 'sict-node-dean',
  },
  {
    id: 'faculty-officer',
    name: 'Faculty Officer & Clearance Desk',
    shortName: 'Clearance Desk',
    category: 'admin',
    floor: '1st Floor',
    wing: 'Admin Wing',
    roomCode: 'ADM 104',
    landmarkCue: 'Directly left of the 1st-floor landing beside the glass partition.',
    hours: 'Mon–Fri, 9:00 AM – 3:00 PM',
    tags: ['clearance', 'faculty officer', 'file', 'freshers', 'stamp', 'dues'],
    svgNodeId: 'sict-node-faculty-officer',
  },
  {
    id: 'hod-csc',
    name: 'HOD Office — Computer Science',
    shortName: 'HOD CSC',
    category: 'hod',
    floor: '2nd Floor',
    wing: 'East Wing',
    roomCode: 'RM 204',
    landmarkCue: 'End of the 2nd-floor East Wing corridor, beside the CSC departmental board.',
    hours: 'Mon–Fri, 10:00 AM – 2:00 PM',
    tags: ['hod', 'computer science', 'csc', 'head of department', 'signature'],
    svgNodeId: 'sict-node-hod-csc',
  },
  {
    id: 'hod-ift',
    name: 'HOD Office — Information Technology',
    shortName: 'HOD IFT',
    category: 'hod',
    floor: '2nd Floor',
    wing: 'West Wing',
    roomCode: 'RM 209',
    landmarkCue: 'Turn left from Staircase A on the 2nd floor, third office on the left.',
    hours: 'Mon–Fri, 10:00 AM – 2:00 PM',
    tags: ['hod', 'ift', 'information technology', 'head of department'],
    svgNodeId: 'sict-node-hod-ift',
  },
  {
    id: 'hod-se',
    name: 'HOD Office — Software Engineering',
    shortName: 'HOD SOE',
    category: 'hod',
    floor: '2nd Floor',
    wing: 'North Wing',
    roomCode: 'RM 214',
    landmarkCue: 'Beside the Software Engineering notice board on the 2nd floor.',
    hours: 'Mon–Fri, 10:00 AM – 2:00 PM',
    tags: ['hod', 'soe', 'software engineering', 'head of department'],
    svgNodeId: 'sict-node-hod-se',
  },
  {
    id: 'slr-1',
    name: 'SLR 1 (School Lecture Room 1)',
    shortName: 'SLR 1',
    category: 'lecture',
    floor: 'Ground Floor',
    wing: 'Lecture Block',
    roomCode: 'SLR-01',
    landmarkCue: 'Large double-door lecture room at the front of the Ground Lecture Block.',
    tags: ['slr', 'slr 1', 'lecture', 'hall', 'class', '100l'],
    svgNodeId: 'sict-node-slr1',
  },
  {
    id: 'slr-2',
    name: 'SLR 2 (School Lecture Room 2)',
    shortName: 'SLR 2',
    category: 'lecture',
    floor: 'Ground Floor',
    wing: 'Lecture Block',
    roomCode: 'SLR-02',
    landmarkCue: 'Adjacent to SLR 1 on the ground-floor Lecture Block walkway.',
    tags: ['slr', 'slr 2', 'lecture', 'hall', 'class'],
    svgNodeId: 'sict-node-slr2',
  },
  {
    id: 'slr-3',
    name: 'SLR 3 (School Lecture Room 3)',
    shortName: 'SLR 3',
    category: 'lecture',
    floor: '1st Floor',
    wing: 'Lecture Block',
    roomCode: 'SLR-03',
    landmarkCue: 'Directly above SLR 1 via the Lecture Block stairwell.',
    tags: ['slr', 'slr 3', 'lecture', 'hall', 'class'],
    svgNodeId: 'sict-node-slr3',
  },
  {
    id: 'slr-4',
    name: 'SLR 4 (School Lecture Room 4)',
    shortName: 'SLR 4',
    category: 'lecture',
    floor: '1st Floor',
    wing: 'Lecture Block',
    roomCode: 'SLR-04',
    landmarkCue: 'Beside SLR 3 at the far end of the 1st-floor Lecture Block.',
    tags: ['slr', 'slr 4', 'lecture', 'hall', 'class'],
    svgNodeId: 'sict-node-slr4',
  },
  {
    id: 'sict-canteen',
    name: 'SICT Courtyard Canteen & Print Stand',
    shortName: 'Canteen & Print',
    category: 'amenity',
    floor: 'Ground Floor',
    wing: 'Central Quad',
    roomCode: 'QUAD-02',
    landmarkCue: 'Shaded courtyard kiosk between the Main Wing and Lab Annex. Printing & snacks.',
    hours: 'Mon–Sat, 8:00 AM – 5:30 PM',
    tags: ['canteen', 'food', 'snacks', 'print', 'photocopy', 'pos'],
    svgNodeId: 'sict-node-canteen',
  },
  {
    id: 'ground-toilets',
    name: 'Restrooms — Ground Floor',
    shortName: 'Ground Toilets',
    category: 'amenity',
    floor: 'Ground Floor',
    wing: 'Near Staircase B',
    roomCode: 'WC-G',
    landmarkCue: 'Walk past Staircase B toward the Courtyard side exit; clearly signed on the left.',
    tags: ['toilet', 'toilets', 'restroom', 'washroom', 'wc'],
    svgNodeId: 'sict-node-wc-g',
  },
  {
    id: 'first-toilets',
    name: 'Restrooms — 1st Floor',
    shortName: '1st Floor Toilets',
    category: 'amenity',
    floor: '1st Floor',
    wing: 'East Corridor',
    roomCode: 'WC-1',
    landmarkCue: 'At the far end of the 1st-floor East Corridor past RM 112.',
    tags: ['toilet', 'toilets', 'restroom', 'washroom', 'wc'],
    svgNodeId: 'sict-node-wc-1',
  },
  {
    id: 'ict-lab',
    name: 'Central Computing Lab',
    shortName: 'Computing Lab',
    category: 'lab',
    floor: 'Ground Floor',
    wing: 'Lab Annex',
    roomCode: 'LAB-01',
    landmarkCue: 'Glass-fronted lab block behind the Central Quad.',
    hours: 'Mon–Fri, 8:00 AM – 6:00 PM',
    tags: ['lab', 'computer', 'practical', 'csc 101'],
    svgNodeId: 'sict-node-lab',
  },
];

export const LECTURERS: LecturerEntry[] = [
  {
    id: 'lec-1',
    name: 'Dr. A. O. Adebanjo',
    role: '100L CSC Level Adviser',
    department: 'Computer Science',
    officePlaceId: 'csc-level-adviser',
    roomLabel: 'RM 108',
    floor: '1st Floor',
    officeHours: 'Mon & Wed, 10:00 AM – 2:00 PM',
  },
  {
    id: 'lec-2',
    name: 'Mrs. T. B. Ogunleye',
    role: '100L IFT Level Adviser',
    department: 'Information Technology',
    officePlaceId: 'ift-level-adviser',
    roomLabel: 'RM 112',
    floor: '1st Floor',
    officeHours: 'Tue & Thu, 10:30 AM – 2:30 PM',
  },
  {
    id: 'lec-3',
    name: 'Engr. C. K. Nwosu',
    role: '100L CYB Level Adviser',
    department: 'Cyber Security',
    officePlaceId: 'cyb-level-adviser',
    roomLabel: 'RM 116',
    floor: '1st Floor',
    officeHours: 'Mon–Fri, 9:30 AM – 1:30 PM',
  },
  {
    id: 'lec-4',
    name: 'Prof. S. M. Balogun',
    role: 'Dean, SICT',
    department: 'Office of the Dean',
    officePlaceId: 'deans-office',
    roomLabel: 'ADM 201',
    floor: '2nd Floor',
    officeHours: 'By secretary schedule, 9:00 AM – 3:30 PM',
  },
  {
    id: 'lec-5',
    name: 'Dr. E. U. Okafor',
    role: 'HOD, Computer Science',
    department: 'Computer Science',
    officePlaceId: 'hod-csc',
    roomLabel: 'RM 204',
    floor: '2nd Floor',
    officeHours: 'Mon–Fri, 10:00 AM – 2:00 PM',
  },
  {
    id: 'lec-6',
    name: 'Dr. H. I. Musa',
    role: 'HOD, Software Engineering',
    department: 'Software Engineering',
    officePlaceId: 'hod-se',
    roomLabel: 'RM 214',
    floor: '2nd Floor',
    officeHours: 'Mon–Fri, 10:00 AM – 2:00 PM',
  },
];

export function getPlaceById(id: string): Place | undefined {
  return PLACES.find((place) => place.id === id);
}
