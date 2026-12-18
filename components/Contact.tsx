import Button from "@/components/ui/Button";
// The address, email subject and LinkedIn link live in lib/site.ts.
import type { Dictionary } from "@/content/i18n/en";
import { CONTACT_EMAIL, contactMailto, LINKEDIN_URL, studioName } from "@/lib/site";

export default function Contact({ t, level = 2 }: { t: Dictionary; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <Heading id="contact-heading" className="max-w-3xl text-[2.2rem] sm:text-6xl">
          {t.contact.title}
        </Heading>
        <p className="mt-5 max-w-xl text-lg text-ink-soft">{t.contact.text}</p>

        <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row">
          <Button href={contactMailto(t.contact.emailSubject)}>{t.contact.email}</Button>
          <Button href={LINKEDIN_URL} variant="secondary" target="_blank" rel="noopener noreferrer">
            LinkedIn
            <span className="sr-only"> {t.a11y.newTab}</span>
          </Button>
        </div>

        {/* the address itself, for anyone who would rather copy it */}
        <p className="mt-6 text-ink-soft">
          {t.contact.orWrite}{" "}
          <a href={contactMailto(t.contact.emailSubject)} className="text-ink underline decoration-ink/30 underline-offset-4 hover:text-primary hover:decoration-primary">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

export function Footer({ t, links }: { t: Dictionary; links: { href: string; label: string }[] }) {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:px-8 md:flex-row md:items-center">
        <p>
          © 2026 {studioName}&nbsp;· <span className="whitespace-nowrap">{t.about.byline}</span>
        </p>
        {/* every page linked from every page, for visitors and for search engines */}
        <nav aria-label={t.footer.pagesNav}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-bold text-ink-soft hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="font-bold text-ink-soft hover:text-primary">
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
