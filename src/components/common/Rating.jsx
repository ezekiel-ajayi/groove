import { Star } from "lucide-react";

export default function Rating({ rating, reviews, compact }) {
  return (
    <div className="flex items-center gap-1.5 text-stone">
      <Star size={13} className="fill-amber-light stroke-amber-light" />
      <span className="text-xs font-medium text-paper">{rating}</span>
      {!compact && <span className="text-xs">({reviews})</span>}
    </div>
  );
}
