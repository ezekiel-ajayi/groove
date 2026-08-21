import { X, ChevronRight, Disc3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CartItem from "./CartItem";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/format";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  const goToCheckout = () => {
    setCartOpen(false);
    navigate("/checkout");
  };

  return (
    <div className={`fixed inset-0 z-50 ${cartOpen ? "" : "pointer-events-none"}`} aria-hidden={!cartOpen}>
      <div
        className="absolute inset-0 bg-black/60 transition-opacity duration-300"
        style={{ opacity: cartOpen ? 1 : 0 }}
        onClick={() => setCartOpen(false)}
      />
      <div
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-ink transition-transform duration-300"
        style={{ transform: cartOpen ? "translateX(0)" : "translateX(100%)" }}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-lg font-medium text-paper">Your bag ({cart.length})</h2>
          <button
            className="gs-focus rounded-full bg-surface p-1.5"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={18} className="text-paper" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <Disc3 size={30} className="text-stone" />
              <p className="font-serif text-lg text-paper">Your bag is empty.</p>
              <button onClick={() => setCartOpen(false)} className="gs-focus text-sm font-medium text-amber-light">
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {cart.map((it) => (
                <CartItem key={it.id} item={it} updateQty={updateQty} removeItem={removeItem} />
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-line px-5 py-4">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-stone">Subtotal</span>
              <span className="font-semibold text-paper">{formatPrice(subtotal)}</span>
            </div>
            <button
              onClick={goToCheckout}
              className="gs-focus flex w-full items-center justify-center gap-1.5 rounded-full bg-amber py-3 text-sm font-semibold text-ink"
            >
              Checkout <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
