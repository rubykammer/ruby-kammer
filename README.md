# Second Take Studio

The website of **Second Take Studio**, a web design studio by Ruby Rachel: custom websites, landing pages and web apps, designed and built fast with Claude Code. Working remotely, in English and Italian.

A single page in two languages, English at `/` and Italian at `/it`: hero, selected work, services, process, skills, about and contact.

Designed and built with **Claude Code** in a series of small steps: plan → one section at a time → restyle → check → deploy.

## Tech

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**: colours, radius, fonts and shadows are design tokens in `app/globals.css`
- **Unbounded** (wordmark, headings, numerals) + **Lato** (body and UI) via `next/font`, self-hosted, so no requests to Google
- Brand look: a rust brand card with a big lowercase wordmark, a clean wave of flat brand-colour bands drawn in SVG (a dashed "first take" line above the refined "second take"), and iridescent text for emphasis, on a dark navy background
- **next/image** for the project screenshots (served as AVIF/WebP, lazy-loaded)
- **Playwright** to capture the project screenshots
- Hosted on **Vercel**. No database, no login, no form backend: contact is a `mailto:` link.

## Project structure

```
app/
  [lang]/layout.tsx     fonts, <html lang>, SEO metadata and language links per language
  [lang]/page.tsx       puts the sections together, with that language's text
  globals.css           design tokens, headings, iridescent text, focus styles, fade-in
  opengraph-image.tsx   1200×630 social preview, generated at build time
  icon.tsx, apple-icon.tsx   "st" favicon and home-screen icon
  robots.ts, sitemap.ts
components/             Nav, Hero, BrandWave, Work, ProjectCard, Services, Process, Skills, About, Contact (+ Footer)
components/ui/          Pill, Button, Tag, BrowserFrame, SectionHeading
content/i18n/en.ts      all English text (titles, sections, projects, email subject)
content/i18n/it.ts      all Italian text, same shape as en.ts
content/projects.ts     the projects in order (slug and link)
lib/i18n.ts             the languages and their addresses
lib/site.ts             studio name, contact email and LinkedIn link
lib/og-fonts.ts         fonts for the generated images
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

- **Any text on the page:** `content/i18n/en.ts` (English) and `content/i18n/it.ts` (Italian). Words between `*stars*` show in the iridescent accent in headings, or highlighted in body text.
- **Contact email and LinkedIn:** `lib/site.ts` (`CONTACT_EMAIL`, `LINKEDIN_URL`). The "Email me" button updates in both languages; its subject line is in the language files.
- **Projects:** add an entry to `content/projects.ts`, its text under `work.projects` in both language files (same slug), and a screenshot at `public/work/<slug>.png` (or add it to `scripts/screenshots.mjs` and run `npm run screenshots`). `badge` adds a label over the screenshot, `note` a small line under the tags.
- **Prices:** at the top of `components/Services.tsx`, in the same order as the packages in the language files. Prices are hidden for now: set `SHOW_PRICES` to `true` to show them, with the VAT and extras line.
- **Colours and fonts:** the `@theme` block at the top of `app/globals.css`.
- **Custom domain:** set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel (e.g. `https://secondtakestudio.co`) so canonical and social-preview URLs use it.

## Quality

- Lighthouse (production build, local): **mobile 96 / 100 / 100 / 100**, **desktop 100 / 100 / 100 / 100** (performance / accessibility / best practices / SEO)
- Checked at 375, 768 and 1280px
- Keyboard-friendly: skip link, visible focus outlines, accessible mobile menu
- Text colours meet WCAG AA contrast
- Fade-in on scroll is skipped entirely when the visitor prefers reduced motion

© 2026 Second Take Studio · by Ruby Rachel · Made with care
