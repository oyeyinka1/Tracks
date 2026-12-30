-- Direction reports submitted from the Tracks app.
-- Public users can only insert; review happens in the Supabase dashboard/export.

create table if not exists public.direction_reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  from_id text not null check (char_length(trim(from_id)) > 0),
  to_id text not null check (char_length(trim(to_id)) > 0),
  route_summary text,
  step_id text,
  step_index integer check (step_index is null or step_index >= 0),
  step_instruction text,
  floor_id text,
  issue_type text not null check (
    issue_type in ('not_found', 'wrong_turn', 'wrong_floor', 'moved_renamed', 'other')
  ),
  note text not null check (char_length(trim(note)) between 1 and 2000),
  map_floor_id text,
  map_x integer check (map_x is null or map_x >= 0),
  map_y integer check (map_y is null or map_y >= 0),
  status text not null default 'open' check (
    status in ('open', 'triaged', 'fixed', 'dismissed')
  )
);

create index if not exists direction_reports_created_at_idx
  on public.direction_reports (created_at desc);

create index if not exists direction_reports_status_idx
  on public.direction_reports (status, created_at desc);

create index if not exists direction_reports_step_idx
  on public.direction_reports (from_id, to_id, step_id);

alter table public.direction_reports enable row level security;

drop policy if exists "Public can submit direction reports" on public.direction_reports;
create policy "Public can submit direction reports"
  on public.direction_reports
  for insert
  to anon, authenticated
  with check (true);

-- Anonymous users need insert permission, but no select/update/delete.
revoke all on table public.direction_reports from anon, authenticated;
grant insert on table public.direction_reports to anon, authenticated;
