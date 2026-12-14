# franchb.com

Personal blog at [franchb.com](https://franchb.com/).

Built with [AstroPaper](https://github.com/satnaing/astro-paper) [v7.2.1](https://github.com/satnaing/astro-paper/releases/tag/v7.2.1) (upstream commit `217c4e3`).

Production builds include scheduled posts and their generated social cards once the publication time is less than 15 minutes away. The allowance is set by `posts.scheduledPostMargin` in `astro-paper.config.ts`.

## Editing the journal

The first published post in the feed with a `cover` leads the homepage.
See the [Tarkovsky essay](src/content/posts/the-house-the-father-and-the-tree-tarkovsky.md)
for the image, caption and credit fields. An optional `shortTitle` keeps the
homepage and archive compact while the full title stays on the article and in RSS.

For an interactive illustration, use an `.mdx` post and import an Astro component
where the example belongs. The [Day 10 post](src/content/posts/advent-of-code-2026-lean-day-10-icy-expanse.mdx)
shows how to embed a [robot replay](src/components/figures/RobotBroadcast.astro)
alongside its plain-text example.

The [Advent of Code index](src/pages/advent-of-code-2026.astro) sorts published
`advent-of-code-2026-lean-day-NN-*` posts by day. When adding a puzzle, register
its figure ID in the index's `examples` map. The picker, adjacent days and
reading progress use the same published list. Visits stay in browser storage.

## Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
node --test src/figures/series.test.mjs
pnpm preview
```
