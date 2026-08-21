import { Link } from "react-router-dom";
import ProductImage from "../common/ProductImage";
import Tag from "../common/Tag";
import Rating from "../common/Rating";
import { formatPrice } from "../../utils/format";

export default function ProductCard({ product, onAdd }) {
  const outOfStock = !product.stock;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="group relative">
      <Link to={`/product/${product.id}`} className="gs-focus relative block" aria-label={`View ${product.name}`}>
        <ProductImage product={product} />
        <Tag tag={product.tag} />
        {outOfStock && (
          <span className="absolute inset-x-3 bottom-3 rounded-full bg-ink/80 px-2.5 py-1 text-center text-[11px] font-semibold text-stone">
            Out of stock
          </span>
        )}
      </Link>

      {!outOfStock && (
        <button
          onClick={() => onAdd(product)}
          className="gs-focus absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-paper px-3.5 py-2 text-xs font-semibold text-ink opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
        >
          Quick add
        </button>
      )}

      <div className="mt-3">
        <p className="text-xs uppercase tracking-wide text-stone">{product.category}</p>
        <Link to={`/product/${product.id}`} className="gs-focus">
          <h3 className="mt-0.5 font-serif text-base font-medium text-paper">{product.name}</h3>
        </Link>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-sm font-semibold text-paper">{formatPrice(product.price)}</span>
          <Rating rating={product.rating} reviews={product.reviews} compact />
        </div>
        {lowStock && <p className="mt-1 text-xs text-amber-light">Only {product.stock} left</p>}
      </div>
    </div>
  );
}
