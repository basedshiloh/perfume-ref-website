import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-zinc-500">
        <p>
          Scent Dupes participates in affiliate programs, including Notino&apos;s. We may earn a
          commission on purchases made through links on this site, at no extra cost to you.{" "}
          <Link href="/disclosure" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
            Read our full disclosure
          </Link>
          .
        </p>
        <p className="mt-3">© {new Date().getFullYear()} Scent Dupes. All fragrance names and brands are trademarks of their respective owners.</p>
      </div>
    </footer>
  );
}
