export type ReportIssueType =
  | 'not_found'
  | 'wrong_turn'
  | 'wrong_floor'
  | 'moved_renamed'
  | 'other';

export interface ReportContext {
  fromId: string;
  toId: string;
  stepId?: string;
}

export interface DirectionReportPayload {
  from_id: string;
  to_id: string;
  route_summary: string;
  step_id: string | null;
  step_index: number | null;
  step_instruction: string | null;
  floor_id: string | null;
  issue_type: ReportIssueType;
  note: string;
  map_floor_id: string | null;
  map_x: number | null;
  map_y: number | null;
}
