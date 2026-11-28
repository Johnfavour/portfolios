# Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · GSAP · Sentry

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Make it yours

1. Edit `src/data/portfolio.ts`. Every `[bracketed]` placeholder lives there.
2. Add your CV at `public/cv.pdf`.
3. Add project screenshots to `public/projects/` and set `image: "/projects/name.png"` on each project.
4. Add `live` and `repo` URLs to a project to show its links.

## Layout

- Small screens: projects stack, screenshot above text.
- Medium (720px+): two columns, alternating sides.
- Large (1100px+): case studies scroll on the left, screenshot pinned on the right.

## Sentry

1. Create a Next.js project at sentry.io and copy its DSN.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SENTRY_DSN`.
3. For source maps on deploy, also set `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` in your host (e.g. Vercel).

Monitoring is disabled when no DSN is set. Test it by throwing an error in a component and checking your Sentry dashboard.

## Deploy

Push to GitHub and import the repo on Vercel.
