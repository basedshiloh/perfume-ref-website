import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDupes, getDupeBySlug } from "@/lib/dupes";
import { NotePyramid } from "@/components/NotePyramid";
import { RatingStars } from "@/components/RatingStars";
import { AffiliateButton } from "@/components/AffiliateButton";

export async function generateStaticParams() {
  return getAllDupes().map((dupe) => ({ slug: dupe.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dupe = getDupeBySlug(slug);
  if (!dupe) return {};

  return {
    title: `${dupe.dupeBrand} ${dupe.dupeName} vs ${dupe.originalBrand} ${dupe.originalName}`,
    description: dupe.summary,
  };
}

export default async function DupePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dupe = getDupeBySlug(slug);
  if (!dupe) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
        Dupe for {dupe.originalBrand} {dupe.originalName}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {dupe.dupeBrand} {dupe.dupeName} vs. {dupe.originalBrand} {dupe.originalName}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <RatingStars rating={dupe.rating} />
        <span className="text-sm text-zinc-500">({dupe.ratingCount.toLocaleString()} community ratings)</span>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
          {dupe.similarityScore}% similarity match
        </span>
      </div>

      <div className="mt-8 grid gap-4 rounded-xl border border-zinc-200 p-6 sm:grid-cols-2 dark:border-zinc-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Dupe price</p>
          <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{dupe.priceDupe}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Original price</p>
          <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{dupe.priceOriginal}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Longevity</p>
          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{dupe.longevity}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Sillage</p>
          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{dupe.sillage}</p>
        </div>
      </div>

      <div className="mt-8">
        <AffiliateButton affiliateKey={dupe.affiliateKey} label={`Check ${dupe.dupeName} price at Notino`} />
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Scent notes</h2>
        <div className="mt-4">
          <NotePyramid notes={dupe.notes} />
        </div>
      </section>

      <section className="mt-12 space-y-4 text-zinc-700 dark:text-zinc-300">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Full review</h2>
        {dupe.fullReview.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Pros</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {dupe.pros.map((pro, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-600">+</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">Cons</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {dupe.cons.map((con, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-red-500">−</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-12 rounded-xl bg-zinc-50 p-6 text-center dark:bg-zinc-900">
        <p className="font-medium text-zinc-900 dark:text-zinc-50">Ready to try {dupe.dupeName}?</p>
        <div className="mt-4">
          <AffiliateButton affiliateKey={dupe.affiliateKey} />
        </div>
      </div>

      <section className="mt-12 border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800">
        <p className="font-semibold uppercase tracking-wide">Sources</p>
        <ul className="mt-2 space-y-1">
          {dupe.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
