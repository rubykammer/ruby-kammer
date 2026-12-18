import Nav from "@/components/Nav";
import { Footer } from "@/components/Contact";
import { getDictionary, otherLocale, pageHref, type Locale } from "@/lib/i18n";

/**
 * What every page shares: skip link, nav, main area and footer.
 * `path` is the page's path without the language ("" for home, "/services", "/work/navia"),
 * used to mark the current nav link and to link the same page in the other language.
 */
export default function SiteShell({
  lang,
  path,
  children,
}: {
  lang: Locale;
  path: string;
  children: React.ReactNode;
}) {
  const t = getDictionary(lang);
  const href = (p: string) => pageHref(lang, p);
  const section = "/" + (path.split("/")[1] ?? ""); // "/work/navia" belongs to "/work"

  const links = [
    { href: href("/work"), label: t.nav.links.work, current: section === "/work" },
    { href: href("/services"), label: t.nav.links.services, current: section === "/services" },
    { href: `${href("/services")}#process`, label: t.nav.links.process },
    { href: href("/about"), label: t.nav.links.about, current: section === "/about" },
    { href: href("/contact"), label: t.nav.links.contact, current: section === "/contact" },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-on-primary"
      >
        {t.a11y.skip}
      </a>
      <div id="top" />
      <Nav
        lang={lang}
        t={{ nav: t.nav, a11y: t.a11y }}
        links={links}
        homeHref={href("")}
        contactHref={href("/contact")}
        alternateHref={pageHref(otherLocale(lang), path)}
      />
      {/* On inner pages the first section drops its top rule: the nav's own rule sits right above it */}
      <main id="main" className={path ? "[&>section:first-child>div]:border-t-0" : undefined}>
        {children}
      </main>
      <Footer
        t={t}
        links={[{ href: href(""), label: "Home" }, ...links.filter((l) => !l.href.includes("#"))]}
      />
    </>
  );
}
