import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Why Scent Dupes exists and how we test perfume alternatives.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        About Scent Dupes
      </h1>
      <div className="mt-6 space-y-4 text-zinc-700 dark:text-zinc-300">
        <p>
          Designer perfume is expensive, and a lot of the appeal of a &quot;dupe&quot; is trust —
          does it actually smell close, or is that just marketing? Scent Dupes exists to answer
          that question honestly, note by note, using data from fragrance communities and
          databases alongside our own comparisons.
        </p>
        <p>
          Every review breaks down the top, heart, and base notes of both the original and the
          alternative, calls out where they genuinely diverge, and gives an honest read on
          longevity and sillage rather than just repeating marketing claims.
        </p>
        <p>
          We link out to retailers, including Notino, where you can buy the fragrances we review.
          See our{" "}
          <a href="/disclosure" className="underline hover:text-zinc-900 dark:hover:text-zinc-50">
            affiliate disclosure
          </a>{" "}
          for details on how that works.
        </p>
      </div>
    </div>
  );
}
