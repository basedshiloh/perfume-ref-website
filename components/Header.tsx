import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Scent Dupes
        </Link>
        <nav className="flex gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/dupes" className="hover:text-zinc-900 dark:hover:text-zinc-50">
            All Dupes
          </Link>
          <Link href="/about" className="hover:text-zinc-900 dark:hover:text-zinc-50">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
