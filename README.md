# franchb.com

Personal blog at [franchb.com](https://franchb.com/).

Built with [AstroPaper](https://github.com/satnaing/astro-paper) [v7.2.1](https://github.com/satnaing/astro-paper/releases/tag/v7.2.1) (upstream commit `217c4e3`).

Production builds include scheduled posts and their generated social cards once the publication time is less than 15 minutes away. The allowance is set by `posts.scheduledPostMargin` in `astro-paper.config.ts`.

## Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```
