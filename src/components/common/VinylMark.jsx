export default function VinylMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" className="fill-paper" />
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="#121211" strokeOpacity="0.15" strokeWidth="0.6" />
      <circle cx="12" cy="12" r="5.4" fill="none" stroke="#121211" strokeOpacity="0.15" strokeWidth="0.6" />
      <circle cx="12" cy="12" r="3.6" className="fill-ink" />
      <circle cx="12" cy="12" r="1.1" className="fill-paper" />
    </svg>
  );
}
