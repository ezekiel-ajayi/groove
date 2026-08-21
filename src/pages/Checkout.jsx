import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ChevronLeft, Loader2 } from "lucide-react";
import CartItem from "../components/cart/CartItem";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS = [
  { key: "name", label: "Full name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "address", label: "Street address", type: "text", autoComplete: "street-address" },
  { key: "city", label: "City", type: "text", autoComplete: "address-level2" },
  { key: "zip", label: "ZIP / postal code", type: "text", autoComplete: "postal-code" },
];

function validate(shipping) {
  const errors = {};
  if (!shipping.name.trim()) errors.name = "Enter your full name.";
  if (!shipping.email.trim()) errors.email = "Enter your email.";
  else if (!EMAIL_RE.test(shipping.email.trim())) errors.email = "Enter a valid email address.";
  if (!shipping.address.trim()) errors.address = "Enter your street address.";
  if (!shipping.city.trim()) errors.city = "Enter your city.";
  if (!shipping.zip.trim()) errors.zip = "Enter your ZIP / postal code.";
  return errors;
}

export default function Checkout() {
  const { cart, subtotal, updateQty, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({ name: "", email: "", address: "", city: "", zip: "" });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Checkout — Groove & Co.";
  }, []);

  if (cart.length === 0) {
    return <Navigate to="/shop" replace />;
  }

  const errors = validate(shipping);
  const hasErrors = Object.keys(errors).length > 0;

  const handleBlur = (key) => setTouched((t) => ({ ...t, [key]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(FIELDS.map((f) => [f.key, true])));
    if (hasErrors) return;

    setSubmitting(true);
    // Simulates a network round-trip to a real payment/order API.
    setTimeout(() => {
      const orderNumber = Math.floor(10000 + Math.random() * 89999);
      clearCart();
      navigate("/order-confirmed", { replace: true, state: { orderNumber, shipping } });
    }, 900);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button onClick={() => navigate(-1)} className="gs-focus mb-6 flex items-center gap-1 text-sm text-stone hover:text-paper">
        <ChevronLeft size={15} /> Back
      </button>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} noValidate>
          <h1 className="font-serif text-2xl text-paper">Shipping details</h1>
          <div className="mt-6 flex flex-col gap-4">
            {FIELDS.map((f) => {
              const showError = touched[f.key] && errors[f.key];
              return (
                <label key={f.key} className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-stone">{f.label}</span>
                  <input
                    type={f.type}
                    autoComplete={f.autoComplete}
                    value={shipping[f.key]}
                    onChange={(e) => setShipping((s) => ({ ...s, [f.key]: e.target.value }))}
                    onBlur={() => handleBlur(f.key)}
                    aria-invalid={Boolean(showError)}
                    aria-describedby={showError ? `${f.key}-error` : undefined}
                    className={`gs-focus rounded-lg border bg-surface px-3 py-2.5 text-sm text-paper outline-none ${
                      showError ? "border-red-700" : "border-line"
                    }`}
                  />
                  {showError && (
                    <span id={`${f.key}-error`} className="text-xs text-red-400">
                      {errors[f.key]}
                    </span>
                  )}
                </label>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="gs-focus mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber py-3 text-sm font-semibold text-ink disabled:opacity-60"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? "Placing order…" : `Place order — ${formatPrice(subtotal)}`}
          </button>
        </form>

        <div>
          <h2 className="font-serif text-xl text-paper">Order summary</h2>
          <ul className="mt-5 flex flex-col gap-4 border-b border-line pb-5">
            {cart.map((it) => (
              <CartItem key={it.id} item={it} updateQty={updateQty} removeItem={removeItem} />
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-stone">Subtotal</span>
            <span className="font-semibold text-paper">{formatPrice(subtotal)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-stone">Shipping</span>
            <span className="font-semibold text-paper">Free</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-base">
            <span className="font-medium text-paper">Total</span>
            <span className="font-semibold text-paper">{formatPrice(subtotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
