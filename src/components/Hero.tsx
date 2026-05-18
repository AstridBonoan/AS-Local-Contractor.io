import { site } from "../config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-700 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, #e8a317 0%, transparent 45%), radial-gradient(circle at 80% 20%, #0f6b4f 0%, transparent 50%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-brand-100 ring-1 ring-white/20">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden />
          Serving {site.serviceAreaLabel}
        </p>
        <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl sm:leading-tight">
          {site.tagline}
        </h1>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-brand-100 sm:text-lg">
          General home repairs, maintenance, and small improvements. Fast
          response, clear pricing, and work done right the first time.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={site.phoneHref}
            className="flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-lg font-bold text-brand-800 shadow-lg transition hover:bg-brand-50 active:scale-[0.99]"
          >
            <svg
              className="h-6 w-6 text-brand-700"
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
            {site.phone}
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center rounded-xl border-2 border-white/40 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
          >
            Free estimate — quick form
          </a>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          {[
            "Same-week scheduling",
            "Free estimates",
            "Licensed & insured",
            "Local, owner-operated",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg bg-white/5 px-3 py-2 ring-1 ring-white/10"
            >
              <CheckIcon />
              <span className="text-brand-50">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-accent-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
