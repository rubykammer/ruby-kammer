import Button from "@/components/ui/Button";
// The address, email subject and LinkedIn link live in lib/site.ts.
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";
import { contactMailto, LINKEDIN_URL, studioName } from "@/lib/site";

export default function Contact({ t }: { t: Dictionary }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* soft rust glow at the top, fading out on every side */}
      <div
        className="border-t border-hairline bg-[radial-gradient(ellipse_55%_40%_at_50%_0%,rgb(158_84_70/0.45),transparent_75%)] py-24 text-center sm:py-32"
      >
        <div data-reveal-children className="flex flex-col items-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{t.contact.label}</p>
          <h2 id="contact-heading" className="mt-4 text-[2.4rem] sm:text-6xl lg:text-7xl">
            <Rich text={t.contact.title} />
          </h2>
          <p className="mt-5 max-w-xl text-balance text-lg text-ink-soft">
            {t.contact.text}
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
            <Button href={contactMailto(t.contact.emailSubject)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.contact.email}
            </Button>
            <Button href={LINKEDIN_URL} variant="secondary" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4V9.75z" />
              </svg>
              LinkedIn
              <span className="sr-only"> {t.a11y.newTab}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:px-8">
        <p className="text-balance text-center sm:text-left">
          © 2026 {studioName}&nbsp;· <span className="whitespace-nowrap">{t.about.byline}</span>&nbsp;·{" "}
          <span className="whitespace-nowrap">{t.footer.builtWith}</span>
        </p>
        <a href="#top" className="font-bold text-ink-soft hover:text-primary">
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
