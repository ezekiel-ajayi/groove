import { useEffect } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import ProductCard from "../components/shop/ProductCard";
import { PRODUCTS } from "../data/products";
import { CATEGORIES, CATEGORY_ICON } from "../data/categories";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();
  const featured = PRODUCTS.filter((p) => p.tag === "Bestseller").slice(0, 4);

  useEffect(() => {
    document.title = "Groove & Co. — Sound worth stopping for";
  }, []);

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-stone">Shop by category</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.filter((c) => c !== "All").map((c) => {
            const Icon = CATEGORY_ICON[c];
            return (
              <Link
                key={c}
                to={`/shop/${encodeURIComponent(c)}`}
                className="gs-focus flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-7 text-center transition-colors hover:border-amber"
              >
                <Icon size={26} strokeWidth={1.25} className="text-amber-light" />
                <span className="text-sm font-medium text-paper">{c}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-serif text-2xl text-paper">Bestsellers</h2>
          <Link to="/shop" className="gs-focus text-sm font-medium text-amber-light">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
