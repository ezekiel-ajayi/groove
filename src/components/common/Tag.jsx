export default function Tag({ tag }) {
  if (!tag) return null;
  const isSale = tag === "Sale";
  return (
    <span
      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${
        isSale ? "bg-amber text-ink" : "bg-paper text-ink"
      }`}
    >
      {tag}
    </span>
  );
}
