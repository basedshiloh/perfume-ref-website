import fs from "node:fs";
import path from "node:path";
import type { Dupe } from "./types";

const DUPES_DIR = path.join(process.cwd(), "content", "dupes");

export function getAllDupes(): Dupe[] {
  const files = fs.readdirSync(DUPES_DIR).filter((f) => f.endsWith(".json"));
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(DUPES_DIR, file), "utf-8");
      return JSON.parse(raw) as Dupe;
    })
    .sort((a, b) => b.rating - a.rating);
}

export function getDupeBySlug(slug: string): Dupe | undefined {
  return getAllDupes().find((d) => d.slug === slug);
}
