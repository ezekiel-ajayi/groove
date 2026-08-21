import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);
const STORAGE_KEY = "groove-cart-v1";
const MAX_QTY_PER_ITEM = 9;

function loadCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Defensive: drop anything that doesn't look like a cart line item, in case
    // the stored shape ever changes between app versions.
    return parsed.filter((it) => it && typeof it.id !== "undefined" && Number.isFinite(it.qty));
  } catch {
    // Corrupt JSON, storage disabled (private browsing), or quota issues —
    // fail safe with an empty cart instead of crashing the app.
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const bumpTimeout = useRef(null);
  const { addToast } = useToast();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage can fail (quota, private mode) — the cart still works for the
      // session, it just won't survive a refresh. Not worth crashing over.
    }
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    if (!product.stock) {
      addToast(`${product.name} is out of stock`, "error");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      const currentQty = existing ? existing.qty : 0;
      const nextQty = Math.min(currentQty + qty, product.stock, MAX_QTY_PER_ITEM);
      if (existing) {
        return prev.map((it) => (it.id === product.id ? { ...it, qty: nextQty } : it));
      }
      return [...prev, { ...product, qty: nextQty }];
    });
    setBump(true);
    clearTimeout(bumpTimeout.current);
    bumpTimeout.current = setTimeout(() => setBump(false), 350);
    addToast(`Added ${product.name} to your bag`);
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: Math.min(Math.max(qty, 1), it.stock ?? MAX_QTY_PER_ITEM) } : it))
        .filter((it) => it.qty > 0)
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((it) => it.id !== id));

  const clearCart = () => setCart([]);

  const subtotal = useMemo(() => cart.reduce((sum, it) => sum + it.price * it.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, it) => sum + it.qty, 0), [cart]);

  const value = {
    cart,
    cartOpen,
    setCartOpen,
    bump,
    subtotal,
    cartCount,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
