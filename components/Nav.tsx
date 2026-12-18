"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import type { Dictionary } from "@/content/i18n/en";
import { otherLocale, type Locale } from "@/lib/i18n";

type NavText = Pick<Dictionary, "nav" | "a11y">;
export type NavLink = { href: string; label: string; current?: boolean };

/**
 * EN / IT switch. The current language is plain text; the other is a link to the same
 * page and section in that language (the #section is carried over when clicked).
 */
function LanguageSwitch({
  lang,
  t,
  alternateHref,
  className = "",
}: {
  lang: Locale;
  t: NavText;
  alternateHref: string;
  className?: string;
}) {
  const other = otherLocale(lang);
  const item = "px-2 py-1 text-xs font-bold uppercase tracking-[0.12em]";
  const current = <span className={`${item} text-ink`} aria-current="true">{lang}</span>;
  const link = (
    <a
      href={alternateHref}
      hrefLang={other}
      lang={other}
      onClick={(e) => {
        e.currentTarget.href = alternateHref + window.location.hash;
      }}
      className={`${item} rounded text-ink-muted transition-colors hover:text-primary`}
    >
      {other}
      {/* spoken as "IT – Italiano" / "EN – English", keeping the visible code in the name */}
      <span className="sr-only"> – {t.nav.switchTo}</span>
    </a>
  );
  return (
    <div className={`flex items-center ${className}`}>
      {lang === "en" ? current : link}
      <span className="text-hairline" aria-hidden="true">/</span>
      {lang === "en" ? link : current}
    </div>
  );
}

export default function Nav({
  lang,
  t,
  links,
  homeHref,
  contactHref,
  alternateHref,
}: {
  lang: Locale;
  t: NavText;
  links: NavLink[];
  homeHref: string;
  contactHref: string;
  alternateHref: string; // this page in the other language
}) {

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Add a background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape, or when the screen grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    // Escape closes the menu and puts focus back on the menu button, so it isn't lost.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-hairline bg-bg/85 backdrop-blur-md"
          : "border-b border-hairline"
      }`}
    >
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Small version of the hero wordmark */}
        <a
          href={homeHref}
          className="flex items-center gap-1.5 whitespace-nowrap font-display text-base font-bold lowercase tracking-[-0.05em] text-ink sm:text-xl"
        >
          second take
          <span className="hidden rounded-full border-[1.5px] border-current px-1.5 py-px text-[0.6rem] font-semibold leading-none tracking-normal sm:inline-block">
            studio
          </span>
        </a>

        {/* Desktop links (from 1024px; below that, the menu button) */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                className="whitespace-nowrap text-sm font-bold text-ink-soft transition-colors hover:text-primary aria-[current=page]:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} t={t} alternateHref={alternateHref} className="mr-2 hidden lg:flex" />
          <Button href={contactHref} size="sm">
            {t.nav.cta}
          </Button>

          {/* Mobile menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-hairline px-5 pb-6 pt-2 lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-xl text-ink hover:text-primary aria-[current=page]:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <LanguageSwitch lang={lang} t={t} alternateHref={alternateHref} className="mt-4 -ml-2 border-t border-hairline pt-4" />
      </div>
    </header>
  );
}
