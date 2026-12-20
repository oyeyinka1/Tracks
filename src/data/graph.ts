// Generated from the SICT map drawings. Coordinates are in each floor's own SVG viewBox.
export type FloorId = 'ground' | 'main-2' | 'main-3' | 'dept-2' | 'dept-3';
export type NodeType = 'entrance' | 'junction' | 'door' | 'stairs' | 'room';
export type EdgeKind = 'walk' | 'door' | 'enter' | 'stairs';
export interface Floor { label: string; level: number; building: string; svg: string; width: number; height: number }
export interface GraphNode { id: string; type: NodeType; floor: FloorId; x: number; y: number; label?: string }
export interface GraphEdge { a: string; b: string; kind: EdgeKind; via?: string }
export interface Place { id: string; name: string; category: string; floor: FloorId; building: string; nodeId: string; cue: string; tags: string[]; confirmed: boolean }
export const FLOORS: Record<FloorId, Floor> = {
 "ground": {
  "label": "Ground floor",
  "level": 1,
  "building": "SICT",
  "svg": "/maps/ground.svg",
  "width": 1170,
  "height": 1040
 },
 "main-2": {
  "label": "2nd floor",
  "level": 2,
  "building": "Main building",
  "svg": "/maps/main-2f.svg",
  "width": 490,
  "height": 195
 },
 "main-3": {
  "label": "3rd floor",
  "level": 3,
  "building": "Main building",
  "svg": "/maps/main-3f.svg",
  "width": 490,
  "height": 195
 },
 "dept-2": {
  "label": "2nd floor",
  "level": 2,
  "building": "Department building",
  "svg": "/maps/dept-2f.svg",
  "width": 460,
  "height": 260
 },
 "dept-3": {
  "label": "3rd floor",
  "level": 3,
  "building": "Department building",
  "svg": "/maps/dept-3f.svg",
  "width": 460,
  "height": 260
 }
};
export const NODES: GraphNode[] = [
 {
  "id": "entrance",
  "type": "entrance",
  "floor": "ground",
  "x": 377,
  "y": 952,
  "label": "SICT Entrance"
 },
 {
  "id": "j_entrance",
  "type": "junction",
  "floor": "ground",
  "x": 377,
  "y": 827
 },
 {
  "id": "j_left",
  "type": "junction",
  "floor": "ground",
  "x": 235,
  "y": 827
 },
 {
  "id": "j_right",
  "type": "junction",
  "floor": "ground",
  "x": 765,
  "y": 827
 },
 {
  "id": "door1",
  "type": "door",
  "floor": "ground",
  "x": 235,
  "y": 612,
  "label": "Door 1"
 },
 {
  "id": "tw1",
  "type": "junction",
  "floor": "ground",
  "x": 235,
  "y": 601
 },
 {
  "id": "lt1",
  "type": "room",
  "floor": "ground",
  "x": 235,
  "y": 380,
  "label": "SICT LT1"
 },
 {
  "id": "tw_a",
  "type": "junction",
  "floor": "ground",
  "x": 316,
  "y": 601
 },
 {
  "id": "telecom",
  "type": "room",
  "floor": "ground",
  "x": 316,
  "y": 634,
  "label": "Telecom Lab"
 },
 {
  "id": "tw_s",
  "type": "junction",
  "floor": "ground",
  "x": 395,
  "y": 601
 },
 {
  "id": "stairA_g",
  "type": "stairs",
  "floor": "ground",
  "x": 395,
  "y": 633,
  "label": "Stairs A"
 },
 {
  "id": "tw2",
  "type": "junction",
  "floor": "ground",
  "x": 765,
  "y": 601
 },
 {
  "id": "door2",
  "type": "door",
  "floor": "ground",
  "x": 765,
  "y": 612,
  "label": "Door 2"
 },
 {
  "id": "tw_ns",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 601
 },
 {
  "id": "ns_can",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 436
 },
 {
  "id": "canteen",
  "type": "room",
  "floor": "ground",
  "x": 786,
  "y": 436,
  "label": "SICT Canteen"
 },
 {
  "id": "ns_up",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 155
 },
 {
  "id": "ue_lt2",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 155
 },
 {
  "id": "le_lt2",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 601
 },
 {
  "id": "lt2",
  "type": "room",
  "floor": "ground",
  "x": 1025,
  "y": 367,
  "label": "SICT LT2"
 },
 {
  "id": "dept_entry",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 139
 },
 {
  "id": "w_slr1",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 110
 },
 {
  "id": "slr1",
  "type": "room",
  "floor": "ground",
  "x": 842,
  "y": 110,
  "label": "SLR 1"
 },
 {
  "id": "w_slr2",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 73
 },
 {
  "id": "slr2",
  "type": "room",
  "floor": "ground",
  "x": 842,
  "y": 73,
  "label": "SLR 2"
 },
 {
  "id": "w_top",
  "type": "junction",
  "floor": "ground",
  "x": 856,
  "y": 30
 },
 {
  "id": "t_mid",
  "type": "junction",
  "floor": "ground",
  "x": 959,
  "y": 30
 },
 {
  "id": "r_top",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 30
 },
 {
  "id": "r_slr3",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 55
 },
 {
  "id": "slr3",
  "type": "room",
  "floor": "ground",
  "x": 1040,
  "y": 55,
  "label": "SLR 3"
 },
 {
  "id": "r_slr4",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 91
 },
 {
  "id": "slr4",
  "type": "room",
  "floor": "ground",
  "x": 1040,
  "y": 91,
  "label": "SLR 4"
 },
 {
  "id": "r_bot",
  "type": "junction",
  "floor": "ground",
  "x": 1025,
  "y": 135
 },
 {
  "id": "m2_stA",
  "type": "stairs",
  "floor": "main-2",
  "x": 133,
  "y": 19,
  "label": "Stairs A"
 },
 {
  "id": "m2_a",
  "type": "junction",
  "floor": "main-2",
  "x": 133,
  "y": 48
 },
 {
  "id": "m2_la",
  "type": "junction",
  "floor": "main-2",
  "x": 36,
  "y": 48
 },
 {
  "id": "la",
  "type": "room",
  "floor": "main-2",
  "x": 36,
  "y": 24,
  "label": "Level Adviser’s Office"
 },
 {
  "id": "m2_b",
  "type": "junction",
  "floor": "main-2",
  "x": 180,
  "y": 48
 },
 {
  "id": "m2_stB",
  "type": "stairs",
  "floor": "main-2",
  "x": 180,
  "y": 20,
  "label": "Stairs B"
 },
 {
  "id": "m3_stB",
  "type": "stairs",
  "floor": "main-3",
  "x": 180,
  "y": 20,
  "label": "Stairs B"
 },
 {
  "id": "m3_b",
  "type": "junction",
  "floor": "main-3",
  "x": 180,
  "y": 48
 },
 {
  "id": "m3_dj",
  "type": "junction",
  "floor": "main-3",
  "x": 108,
  "y": 48
 },
 {
  "id": "dean",
  "type": "room",
  "floor": "main-3",
  "x": 108,
  "y": 23,
  "label": "Dean’s Office"
 },
 {
  "id": "m3_sj",
  "type": "junction",
  "floor": "main-3",
  "x": 31,
  "y": 48
 },
 {
  "id": "sec",
  "type": "room",
  "floor": "main-3",
  "x": 31,
  "y": 23,
  "label": "Dean’s Secretary"
 },
 {
  "id": "uw_comp",
  "type": "junction",
  "floor": "ground",
  "x": 393,
  "y": 155
 },
 {
  "id": "comp_lab",
  "type": "room",
  "floor": "ground",
  "x": 393,
  "y": 123,
  "label": "Comp. Eng. Lab"
 },
 {
  "id": "uw_lib",
  "type": "junction",
  "floor": "ground",
  "x": 325,
  "y": 155
 },
 {
  "id": "lib_stairs",
  "type": "room",
  "floor": "ground",
  "x": 325,
  "y": 125,
  "label": "Stairs to SICT Library"
 },
 {
  "id": "uw_w",
  "type": "junction",
  "floor": "ground",
  "x": 145,
  "y": 155
 },
 {
  "id": "common_room",
  "type": "room",
  "floor": "ground",
  "x": 145,
  "y": 192,
  "label": "Common room"
 },
 {
  "id": "stairE_g",
  "type": "stairs",
  "floor": "ground",
  "x": 959,
  "y": 48,
  "label": "Stairs E"
 },
 {
  "id": "d2_stE",
  "type": "stairs",
  "floor": "dept-2",
  "x": 305,
  "y": 45,
  "label": "Stairs E"
 },
 {
  "id": "d2_t",
  "type": "junction",
  "floor": "dept-2",
  "x": 305,
  "y": 15
 },
 {
  "id": "d2_l0",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 15
 },
 {
  "id": "d2_r0",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 15
 },
 {
  "id": "d2_lg10",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 44.5
 },
 {
  "id": "d2_room_dr-bashir",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 44.5,
  "label": "Dr. Bashir"
 },
 {
  "id": "d2_lg11",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 66.5
 },
 {
  "id": "d2_room_dr-adepoju",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 66.5,
  "label": "Dr. Adepoju"
 },
 {
  "id": "d2_lg12",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 88.5
 },
 {
  "id": "d2_room_dr-aminu",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 88.5,
  "label": "Dr. Aminu"
 },
 {
  "id": "d2_lg13",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 110.5
 },
 {
  "id": "d2_room_dr-kolo",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 110.5,
  "label": "Dr. Kolo"
 },
 {
  "id": "d2_lg14",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 132.5
 },
 {
  "id": "d2_room_saliu",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 132.5,
  "label": "Saliu"
 },
 {
  "id": "d2_lg20",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 178.5
 },
 {
  "id": "d2_room_dr-dalahatu",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 178.5,
  "label": "Dr. Dalahatu"
 },
 {
  "id": "d2_lg21",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 200.5
 },
 {
  "id": "d2_room_dr-atiku",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 200.5,
  "label": "Dr. Atiku"
 },
 {
  "id": "d2_lg22",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 222.5
 },
 {
  "id": "d2_room_dr-ojerinde",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 222.5,
  "label": "Dr. Ojerinde"
 },
 {
  "id": "d2_lg23",
  "type": "junction",
  "floor": "dept-2",
  "x": 44,
  "y": 244.5
 },
 {
  "id": "d2_room_dr-abisoye",
  "type": "room",
  "floor": "dept-2",
  "x": 21,
  "y": 244.5,
  "label": "Dr. Abisoye"
 },
 {
  "id": "d2_rw0",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 44.5
 },
 {
  "id": "d2_room_dr-alabi",
  "type": "room",
  "floor": "dept-2",
  "x": 419,
  "y": 44.5,
  "label": "Dr. Alabi"
 },
 {
  "id": "d2_rw1",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 66.5
 },
 {
  "id": "d2_room_ift-exam-office",
  "type": "room",
  "floor": "dept-2",
  "x": 419,
  "y": 66.5,
  "label": "IFT exam office"
 },
 {
  "id": "d2_rw2",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 88.5
 },
 {
  "id": "d2_room_dr-onyeabor",
  "type": "room",
  "floor": "dept-2",
  "x": 419,
  "y": 88.5,
  "label": "Dr. Onyeabor"
 },
 {
  "id": "d2_rw3",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 110.5
 },
 {
  "id": "d2_room_dr-abdullahi",
  "type": "room",
  "floor": "dept-2",
  "x": 419,
  "y": 110.5,
  "label": "Dr. Abdullahi"
 },
 {
  "id": "d2_rc",
  "type": "junction",
  "floor": "dept-2",
  "x": 374,
  "y": 229
 },
 {
  "id": "d2_room_class",
  "type": "room",
  "floor": "dept-2",
  "x": 419,
  "y": 229,
  "label": "Class (end of the right wing)"
 },
 {
  "id": "d3_stE",
  "type": "stairs",
  "floor": "dept-3",
  "x": 305,
  "y": 45,
  "label": "Stairs E"
 },
 {
  "id": "d3_t",
  "type": "junction",
  "floor": "dept-3",
  "x": 305,
  "y": 15
 },
 {
  "id": "d3_l0",
  "type": "junction",
  "floor": "dept-3",
  "x": 44,
  "y": 15
 },
 {
  "id": "d3_r0",
  "type": "junction",
  "floor": "dept-3",
  "x": 374,
  "y": 15
 },
 {
  "id": "d3_hcs_j",
  "type": "junction",
  "floor": "dept-3",
  "x": 44,
  "y": 60
 },
 {
  "id": "d3_hcs",
  "type": "room",
  "floor": "dept-3",
  "x": 21,
  "y": 60,
  "label": "HOD Computer Science Office"
 },
 {
  "id": "d3_hisms_j",
  "type": "junction",
  "floor": "dept-3",
  "x": 44,
  "y": 232
 },
 {
  "id": "d3_hisms",
  "type": "room",
  "floor": "dept-3",
  "x": 21,
  "y": 232,
  "label": "HOD ISMS Office"
 },
 {
  "id": "d3_hds_j",
  "type": "junction",
  "floor": "dept-3",
  "x": 374,
  "y": 229
 },
 {
  "id": "d3_hds",
  "type": "room",
  "floor": "dept-3",
  "x": 419,
  "y": 229,
  "label": "HOD Data Science Office"
 }
];
export const EDGES: GraphEdge[] = [
 {
  "a": "entrance",
  "b": "j_entrance",
  "kind": "walk",
  "via": "entrance corridor"
 },
 {
  "a": "j_entrance",
  "b": "j_left",
  "kind": "walk",
  "via": "left side walkway"
 },
 {
  "a": "j_left",
  "b": "door1",
  "kind": "walk",
  "via": "left side walkway"
 },
 {
  "a": "door1",
  "b": "tw1",
  "kind": "door"
 },
 {
  "a": "tw1",
  "b": "lt1",
  "kind": "enter"
 },
 {
  "a": "tw1",
  "b": "tw_a",
  "kind": "walk",
  "via": "top walkway"
 },
 {
  "a": "tw_a",
  "b": "telecom",
  "kind": "enter"
 },
 {
  "a": "tw_a",
  "b": "tw_s",
  "kind": "walk",
  "via": "top walkway"
 },
 {
  "a": "tw_s",
  "b": "stairA_g",
  "kind": "enter"
 },
 {
  "a": "tw_s",
  "b": "tw2",
  "kind": "walk",
  "via": "top walkway"
 },
 {
  "a": "j_entrance",
  "b": "j_right",
  "kind": "walk",
  "via": "right side walkway"
 },
 {
  "a": "j_right",
  "b": "door2",
  "kind": "walk",
  "via": "right side walkway"
 },
 {
  "a": "door2",
  "b": "tw2",
  "kind": "door"
 },
 {
  "a": "tw2",
  "b": "tw_ns",
  "kind": "walk",
  "via": "top walkway"
 },
 {
  "a": "ns_can",
  "b": "canteen",
  "kind": "enter"
 },
 {
  "a": "ns_up",
  "b": "dept_entry",
  "kind": "walk",
  "via": "main walkway"
 },
 {
  "a": "ns_up",
  "b": "ue_lt2",
  "kind": "walk",
  "via": "upper walkway to SICT LT2"
 },
 {
  "a": "ue_lt2",
  "b": "lt2",
  "kind": "enter"
 },
 {
  "a": "tw_ns",
  "b": "le_lt2",
  "kind": "walk",
  "via": "lower walkway to SICT LT2"
 },
 {
  "a": "le_lt2",
  "b": "lt2",
  "kind": "enter"
 },
 {
  "a": "dept_entry",
  "b": "w_slr1",
  "kind": "walk",
  "via": "left wing"
 },
 {
  "a": "w_slr1",
  "b": "slr1",
  "kind": "enter"
 },
 {
  "a": "w_slr1",
  "b": "w_slr2",
  "kind": "walk",
  "via": "left wing"
 },
 {
  "a": "w_slr2",
  "b": "slr2",
  "kind": "enter"
 },
 {
  "a": "w_slr2",
  "b": "w_top",
  "kind": "walk",
  "via": "left wing"
 },
 {
  "a": "w_top",
  "b": "t_mid",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "t_mid",
  "b": "r_top",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "r_top",
  "b": "r_slr3",
  "kind": "walk",
  "via": "right wing"
 },
 {
  "a": "r_slr3",
  "b": "slr3",
  "kind": "enter"
 },
 {
  "a": "r_slr3",
  "b": "r_slr4",
  "kind": "walk",
  "via": "right wing"
 },
 {
  "a": "r_slr4",
  "b": "slr4",
  "kind": "enter"
 },
 {
  "a": "r_slr4",
  "b": "r_bot",
  "kind": "walk",
  "via": "right wing"
 },
 {
  "a": "stairA_g",
  "b": "m2_stA",
  "kind": "stairs"
 },
 {
  "a": "m2_stA",
  "b": "m2_a",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m2_a",
  "b": "m2_la",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m2_la",
  "b": "la",
  "kind": "enter"
 },
 {
  "a": "m2_a",
  "b": "m2_b",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m2_b",
  "b": "m2_stB",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m2_stB",
  "b": "m3_stB",
  "kind": "stairs"
 },
 {
  "a": "m3_stB",
  "b": "m3_b",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m3_b",
  "b": "m3_dj",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m3_dj",
  "b": "dean",
  "kind": "enter"
 },
 {
  "a": "m3_dj",
  "b": "m3_sj",
  "kind": "walk",
  "via": "corridor"
 },
 {
  "a": "m3_sj",
  "b": "sec",
  "kind": "enter"
 },
 {
  "a": "tw_ns",
  "b": "ns_can",
  "kind": "walk",
  "via": "main walkway"
 },
 {
  "a": "ns_can",
  "b": "ns_up",
  "kind": "walk",
  "via": "main walkway"
 },
 {
  "a": "r_bot",
  "b": "ue_lt2",
  "kind": "walk",
  "via": "right wing"
 },
 {
  "a": "ns_up",
  "b": "uw_comp",
  "kind": "walk",
  "via": "upper walkway"
 },
 {
  "a": "uw_comp",
  "b": "uw_lib",
  "kind": "walk",
  "via": "upper walkway"
 },
 {
  "a": "uw_lib",
  "b": "uw_w",
  "kind": "walk",
  "via": "upper walkway"
 },
 {
  "a": "uw_comp",
  "b": "comp_lab",
  "kind": "enter"
 },
 {
  "a": "uw_lib",
  "b": "lib_stairs",
  "kind": "enter"
 },
 {
  "a": "uw_w",
  "b": "common_room",
  "kind": "enter"
 },
 {
  "a": "t_mid",
  "b": "stairE_g",
  "kind": "enter"
 },
 {
  "a": "stairE_g",
  "b": "d2_stE",
  "kind": "stairs"
 },
 {
  "a": "d2_stE",
  "b": "d2_t",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d2_t",
  "b": "d2_l0",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d2_t",
  "b": "d2_r0",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d2_l0",
  "b": "d2_lg10",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg10",
  "b": "d2_room_dr-bashir",
  "kind": "enter"
 },
 {
  "a": "d2_lg10",
  "b": "d2_lg11",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg11",
  "b": "d2_room_dr-adepoju",
  "kind": "enter"
 },
 {
  "a": "d2_lg11",
  "b": "d2_lg12",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg12",
  "b": "d2_room_dr-aminu",
  "kind": "enter"
 },
 {
  "a": "d2_lg12",
  "b": "d2_lg13",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg13",
  "b": "d2_room_dr-kolo",
  "kind": "enter"
 },
 {
  "a": "d2_lg13",
  "b": "d2_lg14",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg14",
  "b": "d2_room_saliu",
  "kind": "enter"
 },
 {
  "a": "d2_lg14",
  "b": "d2_lg20",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg20",
  "b": "d2_room_dr-dalahatu",
  "kind": "enter"
 },
 {
  "a": "d2_lg20",
  "b": "d2_lg21",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg21",
  "b": "d2_room_dr-atiku",
  "kind": "enter"
 },
 {
  "a": "d2_lg21",
  "b": "d2_lg22",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg22",
  "b": "d2_room_dr-ojerinde",
  "kind": "enter"
 },
 {
  "a": "d2_lg22",
  "b": "d2_lg23",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d2_lg23",
  "b": "d2_room_dr-abisoye",
  "kind": "enter"
 },
 {
  "a": "d2_r0",
  "b": "d2_rw0",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d2_rw0",
  "b": "d2_room_dr-alabi",
  "kind": "enter"
 },
 {
  "a": "d2_rw0",
  "b": "d2_rw1",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d2_rw1",
  "b": "d2_room_ift-exam-office",
  "kind": "enter"
 },
 {
  "a": "d2_rw1",
  "b": "d2_rw2",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d2_rw2",
  "b": "d2_room_dr-onyeabor",
  "kind": "enter"
 },
 {
  "a": "d2_rw2",
  "b": "d2_rw3",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d2_rw3",
  "b": "d2_room_dr-abdullahi",
  "kind": "enter"
 },
 {
  "a": "d2_rw3",
  "b": "d2_rc",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d2_rc",
  "b": "d2_room_class",
  "kind": "enter"
 },
 {
  "a": "d2_stE",
  "b": "d3_stE",
  "kind": "stairs"
 },
 {
  "a": "d3_stE",
  "b": "d3_t",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d3_t",
  "b": "d3_l0",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d3_t",
  "b": "d3_r0",
  "kind": "walk",
  "via": "top corridor"
 },
 {
  "a": "d3_l0",
  "b": "d3_hcs_j",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d3_hcs_j",
  "b": "d3_hcs",
  "kind": "enter"
 },
 {
  "a": "d3_hcs_j",
  "b": "d3_hisms_j",
  "kind": "walk",
  "via": "left wing corridor"
 },
 {
  "a": "d3_hisms_j",
  "b": "d3_hisms",
  "kind": "enter"
 },
 {
  "a": "d3_r0",
  "b": "d3_hds_j",
  "kind": "walk",
  "via": "right wing corridor"
 },
 {
  "a": "d3_hds_j",
  "b": "d3_hds",
  "kind": "enter"
 }
];
export interface Person { id: string; name: string; department: string; placeId: string }
export const PLACES: Place[] = [
 {
  "id": "entrance",
  "name": "SICT Entrance",
  "category": "entrance",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "entrance",
  "cue": "The main entrance, at the bottom of the map.",
  "tags": [
   "entrance",
   "start",
   "gate"
  ],
  "confirmed": true
 },
 {
  "id": "lt1",
  "name": "SICT LT1",
  "category": "lecture-hall",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "lt1",
  "cue": "Straight ahead after Door 1. Its entrance faces the door.",
  "tags": [
   "lt1",
   "lecture theatre",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "telecom",
  "name": "Telecom Lab",
  "category": "lab",
  "floor": "ground",
  "building": "Main building",
  "nodeId": "telecom",
  "cue": "Just off the top walkway, next to the staircase.",
  "tags": [
   "telecom",
   "telecommunication",
   "lab"
  ],
  "confirmed": true
 },
 {
  "id": "level-adviser",
  "name": "Level Adviser’s Office (300L)",
  "category": "adviser",
  "floor": "main-2",
  "building": "Main building",
  "nodeId": "la",
  "cue": "2nd floor, at the end of the corridor. Ask here for other levels’ advisers.",
  "tags": [
   "level adviser",
   "adviser",
   "300l",
   "course form"
  ],
  "confirmed": true
 },
 {
  "id": "dean",
  "name": "Dean’s Office",
  "category": "office",
  "floor": "main-3",
  "building": "Main building",
  "nodeId": "dean",
  "cue": "3rd floor. Take the stairs up again from the 2nd floor.",
  "tags": [
   "dean",
   "dean office"
  ],
  "confirmed": false
 },
 {
  "id": "dean-secretary",
  "name": "Dean’s Secretary",
  "category": "office",
  "floor": "main-3",
  "building": "Main building",
  "nodeId": "sec",
  "cue": "3rd floor, near the Dean’s Office.",
  "tags": [
   "dean",
   "secretary"
  ],
  "confirmed": false
 },
 {
  "id": "canteen",
  "name": "SICT Canteen",
  "category": "canteen",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "canteen",
  "cue": "On the west side of the main walkway.",
  "tags": [
   "canteen",
   "food",
   "eat"
  ],
  "confirmed": true
 },
 {
  "id": "lt2",
  "name": "SICT LT2",
  "category": "lecture-hall",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "lt2",
  "cue": "Between the two walkways marked “way out to SICT LT2”, east of the main walkway. Entrances face both.",
  "tags": [
   "lt2",
   "lecture theatre",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "slr1",
  "name": "SLR 1",
  "category": "classroom",
  "floor": "ground",
  "building": "Department building",
  "nodeId": "slr1",
  "cue": "West wall of the department building, left wing.",
  "tags": [
   "slr",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "slr2",
  "name": "SLR 2",
  "category": "classroom",
  "floor": "ground",
  "building": "Department building",
  "nodeId": "slr2",
  "cue": "West wall of the department building, left wing.",
  "tags": [
   "slr",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "slr3",
  "name": "SLR 3",
  "category": "classroom",
  "floor": "ground",
  "building": "Department building",
  "nodeId": "slr3",
  "cue": "East wall of the department building, right wing.",
  "tags": [
   "slr",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "slr4",
  "name": "SLR 4",
  "category": "classroom",
  "floor": "ground",
  "building": "Department building",
  "nodeId": "slr4",
  "cue": "East wall of the department building, right wing.",
  "tags": [
   "slr",
   "class"
  ],
  "confirmed": true
 },
 {
  "id": "dr-bashir-office",
  "name": "Dr. Bashir’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-bashir",
  "cue": "2nd floor, left wing (Computer Science), in the corner nearest the stairs.",
  "tags": [
   "dr. bashir",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-adepoju-office",
  "name": "Dr. Adepoju’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-adepoju",
  "cue": "2nd floor, left wing (Computer Science), in the corner nearest the stairs.",
  "tags": [
   "dr. adepoju",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-aminu-office",
  "name": "Dr. Aminu’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-aminu",
  "cue": "2nd floor, left wing (Computer Science), in the corner nearest the stairs.",
  "tags": [
   "dr. aminu",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-kolo-office",
  "name": "Dr. Kolo’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-kolo",
  "cue": "2nd floor, left wing (Computer Science), in the corner nearest the stairs.",
  "tags": [
   "dr. kolo",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "saliu-office",
  "name": "Saliu’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_saliu",
  "cue": "2nd floor, left wing (Computer Science), in the corner nearest the stairs.",
  "tags": [
   "saliu",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-dalahatu-office",
  "name": "Dr. Dalahatu’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-dalahatu",
  "cue": "2nd floor, left wing (Computer Science), toward the end, in the corner.",
  "tags": [
   "dr. dalahatu",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-atiku-office",
  "name": "Dr. Atiku’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-atiku",
  "cue": "2nd floor, left wing (Computer Science), toward the end, in the corner.",
  "tags": [
   "dr. atiku",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-ojerinde-office",
  "name": "Dr. Ojerinde’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-ojerinde",
  "cue": "2nd floor, left wing (Computer Science), toward the end, in the corner.",
  "tags": [
   "dr. ojerinde",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-abisoye-office",
  "name": "Dr. Abisoye’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-abisoye",
  "cue": "2nd floor, left wing (Computer Science), toward the end, in the corner.",
  "tags": [
   "dr. abisoye",
   "lecturer",
   "office",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "dr-alabi-office",
  "name": "Dr. Alabi’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-alabi",
  "cue": "2nd floor, right wing (Software Engineering).",
  "tags": [
   "dr. alabi",
   "lecturer",
   "office",
   "software engineering"
  ],
  "confirmed": false
 },
 {
  "id": "ift-exam-office",
  "name": "IFT exam office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_ift-exam-office",
  "cue": "2nd floor, right wing (Software Engineering).",
  "tags": [
   "ift exam office",
   "lecturer",
   "office",
   "software engineering"
  ],
  "confirmed": false
 },
 {
  "id": "dr-onyeabor-office",
  "name": "Dr. Onyeabor’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-onyeabor",
  "cue": "2nd floor, right wing (Software Engineering).",
  "tags": [
   "dr. onyeabor",
   "lecturer",
   "office",
   "software engineering"
  ],
  "confirmed": false
 },
 {
  "id": "dr-abdullahi-office",
  "name": "Dr. Abdullahi’s Office",
  "category": "lecturer-office",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_dr-abdullahi",
  "cue": "2nd floor, right wing (Software Engineering).",
  "tags": [
   "dr. abdullahi",
   "lecturer",
   "office",
   "software engineering"
  ],
  "confirmed": false
 },
 {
  "id": "comp-eng-lab",
  "name": "Comp. Eng. Lab",
  "category": "lab",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "comp_lab",
  "cue": "North side of the upper walkway.",
  "tags": [
   "comp eng",
   "computer engineering",
   "lab"
  ],
  "confirmed": true
 },
 {
  "id": "sict-library",
  "name": "SICT Library (upstairs)",
  "category": "library",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "lib_stairs",
  "cue": "Take the stairs on the north side of the upper walkway.",
  "tags": [
   "library",
   "books"
  ],
  "confirmed": true
 },
 {
  "id": "common-room",
  "name": "Common room",
  "category": "common",
  "floor": "ground",
  "building": "SICT",
  "nodeId": "common_room",
  "cue": "West end of the upper walkway, beside LT1.",
  "tags": [
   "common room"
  ],
  "confirmed": true
 },
 {
  "id": "dept-class-2f",
  "name": "Class (end of the right wing)",
  "category": "classroom",
  "floor": "dept-2",
  "building": "Department building",
  "nodeId": "d2_room_class",
  "cue": "2nd floor, at the end of the right wing.",
  "tags": [
   "class"
  ],
  "confirmed": false
 },
 {
  "id": "hod-computer-science",
  "name": "HOD Computer Science Office",
  "category": "hod-office",
  "floor": "dept-3",
  "building": "Department building",
  "nodeId": "d3_hcs",
  "cue": "3rd floor, left wing.",
  "tags": [
   "hod",
   "head of department",
   "computer science"
  ],
  "confirmed": false
 },
 {
  "id": "hod-isms",
  "name": "HOD ISMS Office",
  "category": "hod-office",
  "floor": "dept-3",
  "building": "Department building",
  "nodeId": "d3_hisms",
  "cue": "3rd floor, left wing, toward the end.",
  "tags": [
   "hod",
   "head of department",
   "isms"
  ],
  "confirmed": false
 },
 {
  "id": "hod-data-science",
  "name": "HOD Data Science Office",
  "category": "hod-office",
  "floor": "dept-3",
  "building": "Department building",
  "nodeId": "d3_hds",
  "cue": "3rd floor, right wing, toward the end.",
  "tags": [
   "hod",
   "head of department",
   "data science"
  ],
  "confirmed": false
 }
];
export const PEOPLE: Person[] = [
 {
  "id": "dr-bashir",
  "name": "Dr. Bashir",
  "department": "Computer Science",
  "placeId": "dr-bashir-office"
 },
 {
  "id": "dr-adepoju",
  "name": "Dr. Adepoju",
  "department": "Computer Science",
  "placeId": "dr-adepoju-office"
 },
 {
  "id": "dr-aminu",
  "name": "Dr. Aminu",
  "department": "Computer Science",
  "placeId": "dr-aminu-office"
 },
 {
  "id": "dr-kolo",
  "name": "Dr. Kolo",
  "department": "Computer Science",
  "placeId": "dr-kolo-office"
 },
 {
  "id": "saliu",
  "name": "Saliu",
  "department": "Computer Science",
  "placeId": "saliu-office"
 },
 {
  "id": "dr-dalahatu",
  "name": "Dr. Dalahatu",
  "department": "Computer Science",
  "placeId": "dr-dalahatu-office"
 },
 {
  "id": "dr-atiku",
  "name": "Dr. Atiku",
  "department": "Computer Science",
  "placeId": "dr-atiku-office"
 },
 {
  "id": "dr-ojerinde",
  "name": "Dr. Ojerinde",
  "department": "Computer Science",
  "placeId": "dr-ojerinde-office"
 },
 {
  "id": "dr-abisoye",
  "name": "Dr. Abisoye",
  "department": "Computer Science",
  "placeId": "dr-abisoye-office"
 },
 {
  "id": "dr-alabi",
  "name": "Dr. Alabi",
  "department": "Software Engineering",
  "placeId": "dr-alabi-office"
 },
 {
  "id": "dr-onyeabor",
  "name": "Dr. Onyeabor",
  "department": "Software Engineering",
  "placeId": "dr-onyeabor-office"
 },
 {
  "id": "dr-abdullahi",
  "name": "Dr. Abdullahi",
  "department": "Software Engineering",
  "placeId": "dr-abdullahi-office"
 }
];
