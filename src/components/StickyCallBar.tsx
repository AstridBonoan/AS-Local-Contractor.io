import { site } from "../config";

/** Fixed bottom bar on mobile for one-tap calling */
export default function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-800/20 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:hidden">
      <div className="mx-auto flex max-w-5xl gap-2">
        <a
          href={site.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-700 py-3.5 text-base font-bold text-white"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          Call {site.phone}
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center rounded-xl border-2 border-brand-700 px-4 py-3.5 text-sm font-semibold text-brand-700"
        >
          Estimate
        </a>
      </div>
    </div>
  );
}
