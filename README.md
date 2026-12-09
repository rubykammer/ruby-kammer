# Ruby Kammer — Portfolio

My personal portfolio: **web, content & growth, AI-first**. A single page with my selected work, how I work with AI, skills, about and contact.

Designed and built with **Claude Code** in a series of small steps: plan → set-up → one section at a time → polish → deploy.

## Tech

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**: colours, radius and shadows are design tokens in `app/globals.css`
- **Lato** (400 / 700 / 900) via `next/font`, self-hosted, so no requests to Google
- **next/image** for screenshots and portrait (served as AVIF/WebP, lazy-loaded)
- **Playwright** to capture the project screenshots
- Hosted on **Vercel**. No database, no login, no form backend: contact is a `mailto:` link.

## Project structure

```
app/
  layout.tsx            fonts, SEO metadata, Open Graph tags
  page.tsx              puts the sections together
  globals.css           design tokens, background, focus styles, fade-in
  opengraph-image.tsx   1200×630 social preview, generated at build time
  icon.tsx, apple-icon.tsx   "RK" favicon and home-screen icon
  robots.ts, sitemap.ts
components/             Nav, Hero, Work, ProjectCard, HowIWork, Skills, About, Contact
components/ui/          Pill, Button, Tag, BrowserFrame, SectionHeading
content/projects.ts     all project text: edit here to update the cards
lib/site.ts             site URL, title and description
scripts/screenshots.mjs Playwright screenshot script
public/work/            project screenshots
```

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint
npm run screenshots  # re-capture the 4 project screenshots (1440×900)
```

The first time you run `npm run screenshots`, install the browser it uses: `npx playwright install chromium`.

## Editing content

- **Projects:** `content/projects.ts`. Add a project by adding an entry and a matching screenshot at `public/work/<slug>.png` (or add it to `scripts/screenshots.mjs` and run `npm run screenshots`).
- **Portrait:** put `public/ruby.jpg` in place. Until then a neutral "RK" tile is shown.
- **CV:** put `public/Ruby_Kammer_CV.pdf` in place for the "Download CV" button.
- **Colours:** the `@theme` block at the top of `app/globals.css`.
- **Custom domain:** set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel (e.g. `https://rubykammer.com`) so canonical and social-preview URLs use it.

## Quality

- Lighthouse (production build, local): **mobile 96 / 100 / 100 / 100**, **desktop 100 / 100 / 100 / 100** (performance / accessibility / best practices / SEO)
- Checked at 375, 768 and 1280px
- Keyboard-friendly: skip link, visible focus outlines, accessible mobile menu
- Text colours meet WCAG AA contrast
- Fade-in on scroll is skipped entirely when the visitor prefers reduced motion

© 2026 Ruby Kammer · Built with Claude Code
