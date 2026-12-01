import "@/styles/reviews.css";

/** Read-only star rating. Fractions are drawn by clipping a gold row over a grey one. */
export default function Stars({ value, size = "md", label }: { value: number; size?: "sm" | "md" | "lg"; label?: string }) {
  const pct = Math.max(0, Math.min(5, value)) * 20;
  return (
    <span className={"stars " + size} role="img" aria-label={label ?? `${value} out of 5 stars`}>
      <span className="starsBase" aria-hidden="true">★★★★★</span>
      <span className="starsFill" aria-hidden="true" style={{ width: pct + "%" }}>★★★★★</span>
    </span>
  );
}
