import { Disc3 } from "lucide-react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onAdd }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      {products.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-center">
          <Disc3 size={34} className="text-stone" />
          <p className="font-serif text-xl text-paper">Nothing matches that search.</p>
          <p className="text-sm text-stone">Try a different keyword or browse another category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
