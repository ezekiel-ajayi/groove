import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import ProductImage from "../components/common/ProductImage";
import Rating from "../components/common/Rating";
import Breadcrumbs from "../components/common/Breadcrumbs";
import ProductCard from "../components/shop/ProductCard";
import NotFound from "./NotFound";
import { getProductById, getRelatedProducts } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    document.title = product ? `${product.name} — Groove & Co.` : "Not found — Groove & Co.";
    setQty(1);
  }, [product]);

  if (!product) return <NotFound />;

  const outOfStock = !product.stock;
  const related = getRelatedProducts(product);

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: product.category, to: `/shop/${encodeURIComponent(product.category)}` },
          { label: product.name },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ProductImage product={product} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-stone">{product.category}</p>
            <h1 className="mt-1 font-serif text-3xl font-medium text-paper sm:text-4xl">{product.name}</h1>
            <div className="mt-3">
              <Rating rating={product.rating} reviews={product.reviews} />
            </div>
            <p className="mt-5 text-2xl font-semibold text-paper">{formatPrice(product.price)}</p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">{product.desc}</p>

            <p className={`mt-4 text-sm font-medium ${outOfStock ? "text-stone" : "text-amber-light"}`}>
              {outOfStock ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left in stock` : "In stock"}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-4 rounded-full border border-line px-3 py-2">
                <button
                  className="gs-focus disabled:opacity-30"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={outOfStock}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} className="text-paper" />
                </button>
                <span className="w-4 text-center text-sm text-paper">{qty}</span>
                <button
                  className="gs-focus disabled:opacity-30"
                  onClick={() => setQty((q) => Math.min(product.stock || 9, q + 1))}
                  disabled={outOfStock || qty >= product.stock}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} className="text-paper" />
                </button>
              </div>
              <button
                onClick={() => addToCart(product, qty)}
                disabled={outOfStock}
                className="gs-focus flex-1 rounded-full bg-amber py-3 text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                {outOfStock ? "Out of stock" : "Add to bag"}
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-5 font-serif text-2xl text-paper">You might also like</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
