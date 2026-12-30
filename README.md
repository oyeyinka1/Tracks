# Tracks

Tracks is an indoor wayfinding web app for the School of Information & Communication Technology (SICT). It helps freshers and campus visitors find level advisers, lecture rooms, HOD offices, labs, and admin offices with floor-by-floor directions built around real corridor landmarks.

## Features

- **Landing route picker** — choose a start point and destination, then jump into directions.
- **Interactive floor maps** — SVG floor plans for the ground floor, Main building, Department building, and Computer Engineering building.
- **Turn-by-turn directions** — shortest-path routing with floor changes, stairs, doors, landmarks, and distance/time estimates.
- **Map explorer** — search places, use quick chips, tap map pins, and open place details.
- **Lecturers & HOD directory** — search by lecturer name, department, or office and route directly to the location.
- **Mobile-first navigation** — responsive layout, floating mobile menu, and dark/light theme support.
- **Wrong-direction reports** — users can flag a specific step, describe what happened, and optionally pin where they got stuck on the floor map. Reports are stored in Supabase for review.
- **Deep links** — hash-based routes support refresh, sharing, and browser back/forward.
- **Accessibility & motion** — keyboard-friendly controls and reduced-motion handling for map/route animations.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** and **GSAP** / React Bits components
- **Lucide React** icons
- **Supabase** (`@supabase/supabase-js`) for direction report storage
- **Vercel** for deployment

## Project Structure

```text
.
├─ Public/maps/              # Floor-plan SVG assets
├─ scripts/test-routes.ts    # Route graph verification script
├─ src/
│  ├─ components/            # Pages, maps, modals, navigation
│  ├─ data/graph.ts          # SICT places, nodes, edges, and floors
│  ├─ data/routes.ts         # Dijkstra routing and step generation
│  ├─ lib/                   # Supabase client and report submission
│  ├─ types/reports.ts       # Report form/payload types
│  └─ App.tsx                # App shell, views, theme, hash routing
├─ supabase/migrations/      # Direction reports SQL migration
├─ vercel.json               # Vercel build/output configuration
└─ .env.example              # Required environment variable names
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- A Supabase project (required for live direction-report storage)

### Install and run locally

```powershell
npm install
Copy-Item .env.example .env.local
```

Fill in `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Start the dev server:

```powershell
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Environment Variables

| Variable | Where to find it | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API | Public anon key used for insert-only report submissions |

`.env.local` is gitignored. Add the same variables to your Vercel project for Production, Preview, and Development. Vite embeds them at build time, so redeploy after changing them.

## Supabase Setup

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Open **SQL Editor** and run the migration in [`supabase/migrations/20261227000000_direction_reports.sql`](supabase/migrations/20261227000000_direction_reports.sql).
3. Copy the Project URL and anon public key from **Project Settings → API** into `.env.local` (and Vercel environment variables).
4. Restart the dev server.

The migration creates `public.direction_reports` with row-level security enabled. Anonymous visitors can **insert** reports, but cannot select, update, or delete them. Review and triage reports in the Supabase dashboard with the service role.

## Direction Reports

Users can report an issue from two places:

- **Directions → Report this step** — captures the current route and step automatically.
- **Navbar / Footer → Report a wrong direction** — opens the same form for the current route.

The form collects:

- Issue type (`not_found`, `wrong_turn`, `wrong_floor`, `moved_renamed`, `other`)
- Affected step or whole route
- Optional map pin (`map_floor_id`, `map_x`, `map_y` in the floor SVG coordinate system)
- A short description of what the user saw

Review reports in **Supabase → Table Editor → `direction_reports`**:

| Column | Meaning |
| --- | --- |
| `from_id`, `to_id` | Route place IDs |
| `step_id`, `step_index`, `step_instruction` | Reported step snapshot |
| `issue_type`, `note` | User feedback |
| `map_floor_id`, `map_x`, `map_y` | Optional pin location |
| `status` | `open`, `triaged`, `fixed`, or `dismissed` |

To amend directions after reviewing a report:

1. Update the relevant data in `src/data/graph.ts` (places, nodes, edges, cues) and/or the matching SVG in `Public/maps/`.
2. Only edit `src/data/routes.ts` if the step wording or turn logic itself needs changing; normal steps are generated from the graph.
3. Run `npm run test:routes`, `npm run lint`, and `npm run build`.
4. Verify the route in the app, then set the report `status` to `fixed` or `dismissed`.

## Scripts

```powershell
npm run dev         # Start the Vite dev server
npm run lint        # Type-check with tsc --noEmit
npm run test:routes # Validate all place pairs and reachability
npm run build       # Type-check and build for production
npm run preview     # Preview the production build locally
```

## Deep Links

The app uses hash routing so links work on static hosting without server rewrites:

```text
/#/
/#/map
/#/find
/#/lecturers
/#/help
/#/directions?from=entrance&to=level-adviser
```

Refreshing or using the browser back button preserves the current view and route.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables** for Production, Preview, and Development.
4. Deploy. [`vercel.json`](vercel.json) sets the Vite build command, `dist` output directory, and SPA fallback rewrite.
5. After deployment, submit a test report from the live URL and confirm it appears in Supabase. Delete test rows afterward.

## Notes

- This release covers SICT wayfinding; additional faculties are planned.
- Some places are marked **position to confirm** until their map coordinates are verified.
- Direction reports are insert-only for the public; review and moderation happen in Supabase.
- The map and routing graph are versioned in source control; changes should be tested with `npm run test:routes` before deployment.
