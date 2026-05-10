# choaaaa-web

Company web rails. Hello-world Next.js, statically exported, deployed to GitHub Pages on push to `main`.

## Stack

- Next.js 15 (App Router, static export `output: "export"`)
- TypeScript + Tailwind CSS v4
- Hosting: GitHub Pages (free tier)
- CI/CD: GitHub Actions (`.github/workflows/deploy.yml`)

## Dev

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build

```bash
npm run build        # outputs static site to ./out
```

## Deploy

Push to `main`. GitHub Actions builds and deploys to Pages. No manual step.

```bash
git push origin main
```

Live URL: https://daon0908.github.io/choaaaa-web/
Health check: https://daon0908.github.io/choaaaa-web/health/

## Notes

- Free tier only. Any new recurring cost requires CEO approval.
- `next.config.ts` sets `basePath` only when `GITHUB_ACTIONS=true` so local dev stays at `/`.
