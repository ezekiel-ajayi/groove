import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-5 text-xs sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-stone">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link to={item.to} className="gs-focus rounded hover:text-paper">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "text-paper" : ""} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRight size={12} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
