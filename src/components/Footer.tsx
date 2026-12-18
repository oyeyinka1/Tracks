interface FooterProps {
  onOpenReport: () => void;
  onOpenAbout: () => void;
}

export function Footer({ onOpenReport, onOpenAbout }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/70 bg-white pb-20 pt-5 text-xs text-zinc-500 md:pb-6 dark:border-zinc-800/80 dark:bg-[#0d0f13] dark:text-zinc-400">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <span className="font-mono-label text-[11px] tracking-[0.06em] text-zinc-400 dark:text-zinc-500">
          Tracks · SICT Wayfinding
        </span>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={onOpenReport}
            className="cursor-pointer transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Report a wrong direction
          </button>
          <button
            type="button"
            onClick={onOpenAbout}
            className="cursor-pointer transition hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            About
          </button>
        </div>
      </div>
    </footer>
  );
}
