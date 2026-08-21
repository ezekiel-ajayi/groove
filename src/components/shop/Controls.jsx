import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { SORTS } from "../../data/categories";

export default function Controls({ count, sort, setSort, search, setSearch }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2 sm:max-w-xs sm:flex-1">
        <Search size={15} className="shrink-0 text-stone" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search this category…"
          aria-label="Search products"
          className="w-full bg-transparent text-sm text-paper outline-none placeholder:opacity-60"
        />
        {search && (
          <button onClick={() => setSearch("")} aria-label="Clear search" className="gs-focus shrink-0">
            <X size={14} className="text-stone" />
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <p className="text-sm text-stone">
          {count} {count === 1 ? "item" : "items"}
        </p>
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="gs-focus flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm text-paper"
          >
            {sort}
            <ChevronDown size={14} className="text-stone" />
          </button>
          {open && (
            <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
              {SORTS.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSort(s);
                    setOpen(false);
                  }}
                  className={`block w-full px-4 py-2.5 text-left text-sm hover:opacity-80 ${
                    s === sort ? "text-amber-light" : "text-paper"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
