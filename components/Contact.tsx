import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";

const EMAIL = "ruby.kammer@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/ruby-kammer";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div data-reveal className="relative overflow-hidden rounded-card border border-white/[0.07] bg-bg-light/60 px-6 py-14 text-center shadow-soft sm:px-12 sm:py-20">
        {/* soft glow */}
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center">
          <Pill>Contact</Pill>
          <h2 id="contact-heading" className="mt-5 text-4xl sm:text-6xl">
            Let’s work together
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Open to remote roles in web design, content, CRO and AI-assisted marketing. The fastest
            way to reach me is email.
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
            <Button href={`mailto:${EMAIL}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="sr-only">Email </span>
              {EMAIL}
            </Button>
            <Button href={LINKEDIN} variant="secondary" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zM9.5 9.75h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4V9.75z" />
              </svg>
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:px-8">
        <p>© 2026 Ruby Kammer · Built with Claude Code</p>
        <a href="#top" className="font-bold text-ink-soft hover:text-primary">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
