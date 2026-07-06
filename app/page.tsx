import Link from "next/link";
import { getAllDupes } from "@/lib/dupes";
import { DupeCard } from "@/components/DupeCard";

export default function Home() {
  const dupes = getAllDupes();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          Find the designer scent you love — for a fraction of the price.
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          We test affordable perfume alternatives against the designer originals note-by-note, so
          you know exactly how close a dupe really is before you buy.
        </p>
      </section>

      <section className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Latest dupe reviews</h2>
          <Link href="/dupes" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {dupes.map((dupe) => (
            <DupeCard key={dupe.slug} dupe={dupe} />
          ))}
        </div>
      </section>
    </div>
  );
}
