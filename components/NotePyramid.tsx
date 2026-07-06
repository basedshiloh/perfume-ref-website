import type { NotePyramid as NotePyramidType } from "@/lib/types";

export function NotePyramid({ notes }: { notes: NotePyramidType }) {
  const tiers: { label: string; values: string[] }[] = [
    { label: "Top", values: notes.top },
    { label: "Heart", values: notes.heart },
    { label: "Base", values: notes.base },
  ];

  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {tiers.map((tier) => (
        <div key={tier.label} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
          <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{tier.label} notes</dt>
          <dd className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{tier.values.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
