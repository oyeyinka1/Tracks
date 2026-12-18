import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Coffee,
  Compass,
  FileCheck2,
  GraduationCap,
} from 'lucide-react';
import { getPlaceById, type Place } from '../data/places';
import type { AppView } from './Navbar';

interface LandingSectionsProps {
  onNavigate: (view: AppView) => void;
  onQuickRoute: (place: Place) => void;
}

const DIRECTORY_CARDS = [
  {
    id: 'level-advisers',
    title: '100L Level Advisers',
    meta: '1st Floor · RM 108–116',
    description:
      'Course form signing, add/drop approvals, and department onboarding for CSC, IFT, and CYB.',
    placeId: 'csc-level-adviser',
    icon: GraduationCap,
  },
  {
    id: 'deans-office',
    title: "Dean's & Faculty Office",
    meta: '1st–2nd Floor · ADM 104 / 201',
    description:
      'Fresher clearance files, faculty stamping, and secretary submission windows.',
    placeId: 'deans-office',
    icon: Building2,
  },
  {
    id: 'slr-rooms',
    title: 'Lecture Rooms (SLR 1–4)',
    meta: 'Ground & 1st Floor',
    description:
      'Direct routes from the main veranda to Ground and 1st-floor School Lecture Rooms.',
    placeId: 'slr-1',
    icon: BookOpen,
  },
  {
    id: 'canteen-print',
    title: 'Canteen & Print Stand',
    meta: 'Ground Floor · Central Quad',
    description:
      'Quick photocopy, document printing, POS, and shaded breaks behind the main wing.',
    placeId: 'sict-canteen',
    icon: Coffee,
  },
];

const CLEARANCE_TRAIL = [
  {
    step: '01',
    placeId: 'faculty-officer',
    title: 'Faculty Officer & Clearance Desk',
    floor: '1st Floor · ADM 104',
    note: 'Open your faculty file and verify admission documents.',
  },
  {
    step: '02',
    placeId: 'csc-level-adviser',
    title: 'Your Department Level Adviser',
    floor: '1st Floor · RM 108 / 112 / 116',
    note: 'Review 100L courses and get your registration form signed.',
  },
  {
    step: '03',
    placeId: 'hod-csc',
    title: 'Head of Department (HOD) Office',
    floor: '2nd Floor · RM 204–214',
    note: 'Final departmental endorsement for cleared course forms.',
  },
  {
    step: '04',
    placeId: 'sict-canteen',
    title: 'Courtyard Print & Photocopy',
    floor: 'Ground Floor · Central Quad',
    note: 'Make extra copies before submitting to the Dean’s secretary.',
  },
];

export function LandingSections({ onNavigate, onQuickRoute }: LandingSectionsProps) {
  return (
    <div className="border-t border-zinc-200/70 bg-zinc-50/50 dark:border-zinc-800/80 dark:bg-[#0f1217]">
      {/* Section 1: Inside SICT Quick Jump Directory */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.16em] text-[#f05a28]">
              Inside SICT
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Skip asking around the corridor.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('find')}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-700 transition hover:text-[#f05a28] dark:text-zinc-300 dark:hover:text-[#f05a28]"
          >
            Browse all 18 SICT spots
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIRECTORY_CARDS.map((card, index) => {
            const Icon = card.icon;
            const place = getPlaceById(card.placeId);
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => {
                  if (place) onQuickRoute(place);
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 text-left transition hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 transition group-hover:bg-[#f05a28] group-hover:text-white dark:bg-zinc-800 dark:text-zinc-100">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f05a28]" />
                  </div>

                  <p className="font-mono-label mt-4 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {card.meta}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {card.description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#f05a28]">
                  Get walking cues
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Practical Fresher Trail (long-term clearance & registration utility) */}
      <section className="border-t border-zinc-200/70 bg-white dark:border-zinc-800/80 dark:bg-[#0d0f13]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.35fr] lg:px-10">
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono-label inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#f05a28]">
                <FileCheck2 className="h-3.5 w-3.5" />
                Registration &amp; Clearance Trail
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-3xl dark:text-zinc-50">
                Know where each form goes next.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                First-week clearance and semester course registration bounce between floors. Follow the usual SICT order and jump directly to any office on the trail.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-zinc-200/90 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#f05a28]" />
                <div className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                    SICT First (v1):
                  </strong>{' '}
                  Every route starts from landmarks you can actually see — Staircase A, the reception desk, or the Central Quad — with other faculties planned next.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {CLEARANCE_TRAIL.map((item, idx) => {
              const place = getPlaceById(item.placeId);
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono-label flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs font-semibold text-[#f05a28] dark:bg-zinc-800">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400">
                        {item.floor}
                      </p>
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                        {item.note}
                      </p>
                    </div>
                  </div>

                  {place ? (
                    <button
                      type="button"
                      onClick={() => onQuickRoute(place)}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition hover:border-[#f05a28] hover:text-[#f05a28] dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-[#f05a28]"
                    >
                      Route here
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
