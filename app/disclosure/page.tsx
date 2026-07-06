import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How Scent Dupes makes money and how that affects what we recommend.",
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Affiliate Disclosure
      </h1>
      <div className="mt-6 space-y-4 text-zinc-700 dark:text-zinc-300">
        <p>
          Scent Dupes is reader-supported. When you click a &quot;check price&quot; link on this
          site and go on to make a purchase, we may earn a commission from the retailer — including
          Notino, whose affiliate program we participate in. This does not increase the price you
          pay.
        </p>
        <p>
          These commissions help cover the cost of buying and testing the fragrances we review.
          They do not influence which products we choose to review or the opinions expressed in
          our reviews — if a dupe doesn&apos;t hold up against the original, we say so.
        </p>
        <p>
          Fragrance note breakdowns and community comparison data referenced in our reviews are
          sourced from public fragrance databases and cited at the bottom of each article.
        </p>
        <p>
          If you have questions about a specific review or our affiliate relationships, feel free
          to reach out.
        </p>
      </div>
    </div>
  );
}
