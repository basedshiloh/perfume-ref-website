import Link from "next/link";
import type { Dupe } from "@/lib/types";
import { RatingStars } from "./RatingStars";

export function DupeCard({ dupe }: { dupe: Dupe }) {
  return (
    <Link
      href={`/dupes/${dupe.slug}`}
      className="block rounded-xl border border-zinc-200 p-6 transition-shadow hover:shadow-md dark:border-zinc-800"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        Dupe for {dupe.originalBrand} {dupe.originalName}
      </p>
      <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        {dupe.dupeBrand} {dupe.dupeName}
      </h3>
      <div className="mt-2">
        <RatingStars rating={dupe.rating} />
      </div>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">{dupe.summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-zinc-900 dark:text-zinc-50">{dupe.priceDupe}</span>
        <span className="text-zinc-500">{dupe.similarityScore}% match</span>
      </div>
    </Link>
  );
}
