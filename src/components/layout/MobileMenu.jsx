import { useState } from "react";
import { X, Search } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import VinylMark from "../common/VinylMark";
import { CATEGORIES } from "../../data/categories";

export default function MobileMenu({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-40 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className="absolute inset-0 bg-black/60 transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0 }}
        onClick={onClose}
      />
      <div
        className="absolute left-0 top-0 h-full w-72 border-r border-line bg-ink px-6 py-5 transition-transform duration-300"
        style={{ transform: open ? "translateX(0)" : "translateX(-100%)" }}
      >
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <VinylMark size={22} />
            <span className="font-serif text-base font-semibold text-paper">Groove &amp; Co.</span>
          </Link>
          <button className="gs-focus rounded-md p-1" onClick={onClose} aria-label="Close menu">
            <X size={20} className="text-paper" />
          </button>
        </div>

        <form onSubmit={submitSearch} className="mb-6 flex items-center gap-2 rounded-full border border-line px-3 py-2">
          <Search size={16} className="text-stone" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gear…"
            aria-label="Search products"
            className="w-full bg-transparent text-sm text-paper outline-none"
          />
        </form>

        <nav className="flex flex-col gap-1">
          {CATEGORIES.map((c) => (
            <NavLink
              key={c}
              to={c === "All" ? "/shop" : `/shop/${encodeURIComponent(c)}`}
              onClick={onClose}
              end={c === "All"}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? "bg-surface text-paper" : "text-paper"}`
              }
            >
              {c}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
