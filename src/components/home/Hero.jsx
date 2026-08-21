import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-amber-light">
            New arrivals — Vol. 04
          </p>
          <h1 className="font-serif text-5xl font-medium leading-[1.05] text-paper sm:text-6xl lg:text-6xl">
            Sound worth
            <br />
            stopping for.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone">
            Turntables, headphones and speakers chosen for how they make a room feel — not just how they measure on
            a spec sheet.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#all"
              className="gs-focus rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Shop the collection
            </a>
            <a href="#turntables" className="gs-focus flex items-center gap-1.5 text-sm font-medium text-paper">
              View turntables <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full bg-amber opacity-[0.18] blur-3xl sm:h-80 sm:w-80" />
          <div className="relative">
            <svg width="280" height="280" viewBox="0 0 280 280" className="animate-spin_slow">
              <circle cx="140" cy="140" r="132" className="fill-surface stroke-line" />
              {[110, 88, 66, 46].map((r) => (
                <circle key={r} cx="140" cy="140" r={r} fill="none" className="stroke-line" strokeWidth="1" />
              ))}
              <circle cx="140" cy="140" r="30" className="fill-ink" />
              <circle cx="140" cy="140" r="4" className="fill-paper" />
            </svg>
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="absolute -right-6 -top-4 sm:-right-10 sm:-top-6"
            >
              <line
                x1="100"
                y1="14"
                x2="46"
                y2="66"
                className="stroke-amber-light"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="100" cy="14" r="9" className="fill-amber-light" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
