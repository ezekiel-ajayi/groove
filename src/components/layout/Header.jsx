import { useState } from "react";
import { ShoppingBag, Menu, Search } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import VinylMark from "../common/VinylMark";
import { CATEGORIES } from "../../data/categories";
import { useCart } from "../../context/CartContext";

export default function Header({ onMenuClick }) {
  const { cartCount, bump, setCartOpen } = useCart();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button className="gs-focus -ml-2 rounded-md p-2 md:hidden" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={22} className="text-paper" />
        </button>

        <Link to="/" className="flex items-center gap-2">
          <VinylMark size={26} />
          <span className="font-serif text-lg font-semibold tracking-tight text-paper">Groove &amp; Co.</span>
        </Link>

        <nav className="ml-8 hidden gap-7 md:flex">
          {CATEGORIES.map((c) => (
            <NavLink
              key={c}
              to={c === "All" ? "/shop" : `/shop/${encodeURIComponent(c)}`}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? "text-paper" : "text-stone hover:text-paper"}`
              }
              end={c === "All"}
            >
              {c}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <form onSubmit={submitSearch} className="hidden items-center gap-2 rounded-full border border-line px-3 py-2 sm:flex">
            <Search size={16} className="text-stone" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gear…"
              aria-label="Search products"
              className="w-36 bg-transparent text-sm text-paper outline-none placeholder:opacity-60 lg:w-52"
            />
          </form>
          <button
            className="gs-focus relative rounded-full bg-surface p-2.5"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
          >
            <ShoppingBag size={19} className="text-paper" />
            {cartCount > 0 && (
              <span
                className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber text-[11px] font-bold text-ink ${
                  bump ? "animate-bump" : ""
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
