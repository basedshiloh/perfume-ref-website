export function AffiliateButton({
  affiliateKey,
  label = "Check price at Notino",
}: {
  affiliateKey: string;
  label?: string;
}) {
  return (
    <a
      href={`/go/${affiliateKey}`}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {label} →
    </a>
  );
}
