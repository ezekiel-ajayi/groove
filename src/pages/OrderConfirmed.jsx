import { useEffect } from "react";
import { Navigate, Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";

export default function OrderConfirmed() {
  const location = useLocation();
  const state = location.state;

  useEffect(() => {
    document.title = "Order confirmed — Groove & Co.";
  }, []);

  // Guards against a direct visit or a page refresh, where router state
  // (and the order it describes) no longer exists.
  if (!state?.orderNumber) {
    return <Navigate to="/" replace />;
  }

  const { orderNumber, shipping } = state;

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber">
        <Check size={26} className="text-ink" />
      </div>
      <h1 className="mt-5 font-serif text-3xl text-paper">Order confirmed</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        Order <span className="font-semibold text-paper">#{orderNumber}</span> is on its way to{" "}
        {shipping?.name || "you"}. A receipt was sent to {shipping?.email}.
      </p>
      <Link to="/shop" className="gs-focus mt-8 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink">
        Continue shopping
      </Link>
    </div>
  );
}
