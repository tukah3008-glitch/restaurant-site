export function StarRating({
  value,
  max = 5,
  size = "md",
}: {
  value: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "sm" ? "text-sm" : "text-lg";
  return (
    <span
      className={`inline-flex gap-0.5 text-gold ${sizeClass}`}
      aria-label={`${value} av ${max} stjärnor`}
    >
      {Array.from({ length: max }, (_, i) => (
        <span key={i} aria-hidden>
          {i < value ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}
