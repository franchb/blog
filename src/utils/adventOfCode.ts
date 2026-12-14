import type { CollectionEntry } from "astro:content";
import { getPostUrl } from "./getPostPaths";
import { postFilter } from "./postFilter";

export const adventPath = "advent-of-code-2026";
export const adventTitle = "Advent of Code 2026 in Lean";

type Post = CollectionEntry<"posts">;

// Use the stable post IDs for ordering. Editing a title or updating an older
// article must not change the reader's route through the series.
export function adventDay({ id, filePath, data }: Post) {
  const match = /^advent-of-code-2026-lean-day-(\d+)-/.exec(id);
  if (!match) return;
  const day = Number(match[1]);
  return {
    id,
    filePath,
    day,
    title:
      data.shortTitle ??
      data.title.replace(/^Advent of Code 2026 in Lean, Day \d+ — /, ""),
    description: data.description,
  };
}

export function adventSeries(posts: Post[]) {
  return posts
    .filter(postFilter)
    .map(adventDay)
    .filter(entry => entry !== undefined)
    .sort((a, b) => a.day - b.day);
}

export type AdventNavigation = {
  days: ReturnType<typeof adventSeries>;
  currentIndex: number;
};

export function adventDayLink(
  { id, filePath, day, title }: AdventNavigation["days"][number],
  locale?: string
) {
  return {
    key: `${adventPath}:visited:${day}`,
    label: `Day ${day} — ${title}`,
    href: getPostUrl(id, filePath, locale),
  };
}
