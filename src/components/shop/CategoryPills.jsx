import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/categories";

export default function CategoryPills({ active }) {
  return (
    <div className="gs-scrollbar-none mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8">
      {CATEGORIES.map((c) => {
        const isActive = active === c;
        return (
          <Link
            key={c}
            to={c === "All" ? "/shop" : `/shop/${encodeURIComponent(c)}`}
            className={`gs-focus shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              isActive ? "border-amber bg-amber text-ink" : "border-line bg-transparent text-paper"
            }`}
          >
            {c}
          </Link>
        );
      })}
    </div>
  );
}
