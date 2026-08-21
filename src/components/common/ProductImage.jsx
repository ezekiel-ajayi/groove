import { useState } from "react";
import ProductArt from "./ProductArt";

export default function ProductImage({ product, className = "" }) {
  const [status, setStatus] = useState(product.image ? "loading" : "empty");

  if (!product.image || status === "error") {
    return (
      <div className={className}>
        <ProductArt category={product.category} tag={product.tag} />
      </div>
    );
  }

  return (
    <div className={`relative aspect-square overflow-hidden rounded-xl bg-surface ${className}`}>
      {status === "loading" && <div className="absolute inset-0 animate-pulse bg-surface-2" />}
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        decoding="async"
        width={800}
        height={800}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
