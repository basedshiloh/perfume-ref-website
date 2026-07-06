export function RatingStars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <span className="inline-flex items-center gap-1 text-amber-500" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const char = i < full ? "★" : i === full && hasHalf ? "★" : "☆";
        return (
          <span key={i} className={i < full || (i === full && hasHalf) ? "" : "text-zinc-300 dark:text-zinc-700"}>
            {char}
          </span>
        );
      })}
      <span className="ml-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">{rating.toFixed(1)}</span>
    </span>
  );
}
