import { Link } from "react-router-dom";
import VinylMark from "../common/VinylMark";
import { CATEGORIES } from "../../data/categories";

export default function Footer() {
  return (
    <footer className="mt-10">
      <div className="gs-grooves h-3 w-full" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <VinylMark size={22} />
              <span className="font-serif text-base font-semibold text-paper">Groove &amp; Co.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone">
              A small, careful catalogue of turntables, headphones and speakers for people who listen closely.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper">Shop</h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-stone">
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <li key={c}>
                  <Link to={`/shop/${encodeURIComponent(c)}`} className="hover:text-paper">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper">Help</h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-stone">
              <li>Shipping &amp; returns</li>
              <li>Warranty</li>
              <li>Contact us</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper">Stay in the loop</h4>
            <p className="mt-3 text-sm text-stone">New drops, restocks, no noise.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex gap-2">
              <input
                placeholder="you@email.com"
                aria-label="Email address"
                className="gs-focus w-full rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-paper outline-none"
              />
              <button className="gs-focus shrink-0 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-stone sm:flex-row">
          <span>© {new Date().getFullYear()} Groove &amp; Co. All rights reserved.</span>
          <span>Made for people who still flip the record over.</span>
        </div>
      </div>
    </footer>
  );
}
