# Second Take Studio

The website of **Second Take Studio**, a web design studio by Ruby Rachel: custom websites, landing pages and web apps, designed and built fast with Claude Code. Based in Trentino, working remotely.

A single page: hero, selected work, services, process, skills, about and contact.

Designed and built with **Claude Code** in a series of small steps: plan → one section at a time → restyle → check → deploy.

## Tech

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**: colours, radius, fonts and shadows are design tokens in `app/globals.css`
- **Unbounded** (wordmark, headings, numerals) + **Lato** (body and UI) via `next/font`, self-hosted, so no requests to Google
- Brand look: a rust brand card with a big lowercase wordmark, an iridescent glass ribbon drawn in SVG, and iridescent text for emphasis, on a dark navy background
- **next/image** for the project screenshots (served as AVIF/WebP, lazy-loaded)
- **Playwright** to capture the project screenshots
- Hosted on **Vercel**. No database, no login, no form backend: contact is a `mailto:` link.

## Project structure

```
app/
  layout.tsx            fonts, SEO metadata, Open Graph tags
  page.tsx              puts the sections together
  globals.css           design tokens, headings, iridescent text, focus styles, fade-in
  opengraph-image.tsx   1200×630 social preview, generated at build time
  icon.tsx, apple-icon.tsx   "st" favicon and home-screen icon
  robots.ts, sitemap.ts
components/             Nav, Hero, GlassRibbon, Work, ProjectCard, Services, Process, Skills, About, Contact (+ Footer)
components/ui/          Pill, Button, Tag, BrowserFrame, SectionHeading
content/projects.ts     all project text: edit here to update the work cards
lib/site.ts             studio name, byline, title, description, contact email and LinkedIn link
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

- **Contact email, email subject and LinkedIn:** `lib/site.ts` (`CONTACT_EMAIL`, `CONTACT_SUBJECT`, `LINKEDIN_URL`). The "Email me" button updates everywhere.
- **Studio name and byline:** `lib/site.ts` (`studioName`, `byline`, `founder`).
- **Projects:** `content/projects.ts`. Add a project by adding an entry and a matching screenshot at `public/work/<slug>.png` (or add it to `scripts/screenshots.mjs` and run `npm run screenshots`). `badge` adds a label over the screenshot, `note` a small line under the tags.
- **Services and prices:** the lists at the top of `components/Services.tsx`. Prices are hidden for now: set `SHOW_PRICES` to `true` to show them, with the VAT and extras line.
- **Process steps:** `components/Process.tsx`. **Skills:** `components/Skills.tsx`.
- **Colours and fonts:** the `@theme` block at the top of `app/globals.css`.
- **Custom domain:** set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel (e.g. `https://secondtakestudio.co`) so canonical and social-preview URLs use it.

## Quality

- Lighthouse (production build, local): **mobile 96 / 100 / 100 / 100**, **desktop 100 / 100 / 100 / 100** (performance / accessibility / best practices / SEO)
- Checked at 375, 768 and 1280px
- Keyboard-friendly: skip link, visible focus outlines, accessible mobile menu
- Text colours meet WCAG AA contrast
- Fade-in on scroll is skipped entirely when the visitor prefers reduced motion

© 2026 Second Take Studio · by Ruby Rachel · Built with Claude Code
