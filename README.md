# verifystartup_new_ui

Marketing site for VerifyStartup: the home page, the startup page (`/founders`), the investor page (`/investors`) and the Investor Readiness Score page.

Built with Vite, React, TypeScript, Tailwind CSS v4 and Motion.

## Run it

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build goes to `dist/`.

## Where things are

- `src/pages/` – the four pages
- `src/sections/` – page sections (hero slider, how it works, plans, FAQ and so on)
- `src/components/Assets.tsx` – the small product visuals shown inside cards
- `src/lib/content.ts` – all page copy, plans and links
- `public/images/`, `public/videos/` – photos and the closing video

## Deploy on Vercel

Import this repository in Vercel. `vercel.json` already sets the build (`npm run build`, output `dist`) and sends every page address to `index.html`, so links such as `/founders` and `/investors` open directly and survive a refresh.
