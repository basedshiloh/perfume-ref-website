import type { Metadata } from "next";
import { getAllDupes } from "@/lib/dupes";
import { DupeCard } from "@/components/DupeCard";

export const metadata: Metadata = {
  title: "All Perfume Dupes & Alternatives",
  description: "Browse every designer perfume dupe we've tested and reviewed.",
};

export default function DupesPage() {
  const dupes = getAllDupes();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        All Dupes
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Every affordable alternative we&apos;ve tested against its designer original.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {dupes.map((dupe) => (
          <DupeCard key={dupe.slug} dupe={dupe} />
        ))}
      </div>
    </div>
  );
}
