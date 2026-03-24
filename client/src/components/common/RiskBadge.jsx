/**
 * RiskBadge
 * Props:
 *   score  — number 0–100
 *   size   — "sm" | "md" (default "md")
 */
export default function RiskBadge({ score, size = "md" }) {
  const getLevel = (s) => {
    if (s >= 75) return { label: "Critical", color: "#f43f5e", bg: "rgba(244,63,94,0.12)", border: "rgba(244,63,94,0.28)" };
    if (s >= 50) return { label: "High",     color: "#f97316", bg: "rgba(249,115,22,0.12)", border: "rgba(249,115,22,0.28)" };
    if (s >= 25) return { label: "Medium",   color: "#facc15", bg: "rgba(250,204,21,0.1)",  border: "rgba(250,204,21,0.25)" };
    return              { label: "Low",      color: "#22c55e", bg: "rgba(34,197,94,0.1)",   border: "rgba(34,197,94,0.22)" };
  };

  const { label, color, bg, border } = getLevel(score ?? 0);

  const padding = size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold ${padding}`}
      style={{ background: bg, border: `1px solid ${border}`, color }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 5px ${color}` }}
      />
      {label}
    </span>
  );
}