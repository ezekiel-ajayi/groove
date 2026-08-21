import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import CategoryPills from "../components/shop/CategoryPills";
import Controls from "../components/shop/Controls";
import ProductGrid from "../components/shop/ProductGrid";
import Breadcrumbs from "../components/common/Breadcrumbs";
import { PRODUCTS } from "../data/products";
import { CATEGORIES } from "../data/categories";
import { useCart } from "../context/CartContext";

export default function Shop() {
  const { category: rawCategory } = useParams();
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();

  const category = CATEGORIES.includes(rawCategory) ? rawCategory : "All";
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState("Featured");

  // Re-sync when arriving via a header/footer search link with a `q` param.
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setSearch(q);
  }, [searchParams]);

  useEffect(() => {
    document.title = category === "All" ? "Shop all — Groove & Co." : `${category} — Groove & Co.`;
  }, [category]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => category === "All" || p.category === category);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    switch (sort) {
      case "Price: Low to High":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "Top Rated":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [category, search, sort]);

  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: category === "All" ? "Shop" : category }]} />
      <div className="mx-auto max-w-7xl px-4 pb-2 pt-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-paper">{category === "All" ? "Shop all" : category}</h1>
      </div>
      <div className="pt-4">
        <CategoryPills active={category} />
        <Controls count={filtered.length} sort={sort} setSort={setSort} search={search} setSearch={setSearch} />
        <ProductGrid products={filtered} onAdd={addToCart} />
      </div>
    </div>
  );
}
