import type { DirectionReportPayload } from '../types/reports';
import { supabase } from './supabase';

export async function submitDirectionReport(payload: DirectionReportPayload) {
  if (!supabase) {
    throw new Error('Reporting is not connected yet. Please add the Supabase environment variables.');
  }

  const { error } = await supabase.from('direction_reports').insert(payload);

  if (error) {
    throw new Error(error.message);
  }
}
