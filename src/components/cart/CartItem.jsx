import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import ProductImage from "../common/ProductImage";
import { formatPrice } from "../../utils/format";

export default function CartItem({ item, updateQty, removeItem }) {
  const atMax = item.qty >= (item.stock ?? 9);

  return (
    <li className="flex gap-3">
      <Link to={`/product/${item.id}`} className="w-16 shrink-0">
        <ProductImage product={item} />
      </Link>
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/product/${item.id}`} className="font-serif text-sm font-medium text-paper hover:underline">
            {item.name}
          </Link>
          <button onClick={() => removeItem(item.id)} className="gs-focus shrink-0" aria-label={`Remove ${item.name}`}>
            <Trash2 size={15} className="text-stone" />
          </button>
        </div>
        <p className="text-xs text-stone">{formatPrice(item.price)}</p>
        <div className="mt-auto flex items-center gap-3 pt-2">
          <div className="flex items-center gap-3 rounded-full border border-line px-2.5 py-1">
            <button
              className="gs-focus disabled:opacity-30"
              onClick={() => updateQty(item.id, item.qty - 1)}
              aria-label="Decrease quantity"
            >
              <Minus size={12} className="text-paper" />
            </button>
            <span className="w-3 text-center text-xs text-paper">{item.qty}</span>
            <button
              className="gs-focus disabled:opacity-30"
              onClick={() => updateQty(item.id, item.qty + 1)}
              disabled={atMax}
              aria-label="Increase quantity"
            >
              <Plus size={12} className="text-paper" />
            </button>
          </div>
          {atMax && <span className="text-[11px] text-stone">Max in stock</span>}
          <span className="ml-auto text-sm font-semibold text-paper">{formatPrice(item.price * item.qty)}</span>
        </div>
      </div>
    </li>
  );
}
