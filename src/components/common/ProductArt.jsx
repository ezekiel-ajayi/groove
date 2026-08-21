import { Disc3 } from "lucide-react";
import { CATEGORY_ICON } from "../../data/categories";

export default function ProductArt({ category, tag }) {
  const Icon = CATEGORY_ICON[category] || Disc3;
  const glow = tag ? "bg-amber" : "bg-stone";

  return (
    <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_30%_20%,theme(colors.surface.2),theme(colors.ink)_70%)]">
      <div className={`absolute h-24 w-24 rounded-full opacity-25 blur-2xl ${glow}`} />
      <Icon size={46} strokeWidth={1.25} className="text-amber-light" />
    </div>
  );
}
