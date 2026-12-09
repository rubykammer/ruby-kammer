// All the text for the "Selected work" section lives here.
// Edit freely: the cards update automatically.

export type Project = {
  slug: string; // matches the screenshot in /public/work/<slug>.png
  name: string;
  url: string;
  status?: "wip"; // shows a "Work in progress" badge
  summary: string;
  built: string;
  role: string;
  tags: string[];
  /** Optional "How it works" panel: [label, description] pairs. */
  howItWorks?: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "menstrual-group",
    name: "The Menstrual Group",
    url: "https://the-menstrual-group.vercel.app/",
    summary:
      "A health education platform about menstrual cycles, for people who have periods and the partners, dads and friends who want to support them.",
    built:
      "A full-stack web app with an interactive four-phase cycle diagram, blog, glossary, quiz, myths section with NHS sources, a members' forum, a shop and a paid Pro tier, plus two AI features.",
    role: "Concept, design and full build. Final project for SheCodes AI Pro.",
    tags: ["Claude Code", "Next.js", "Gemini API", "Stripe", "Supabase", "Vercel"],
    howItWorks: [
      [
        "AI",
        "“Ask AuntFlo” chat assistant and a “Help me say it” message helper, powered by Google Gemini, with model fallback and a daily usage cap",
      ],
      [
        "Payments",
        "Stripe Checkout for the shop and Pro subscription, with webhooks confirming payments (test mode)",
      ],
      [
        "Login",
        "Google sign-in, written by hand with signed-cookie sessions, plus a role-based admin area with rate-limited login",
      ],
      [
        "Database",
        "Supabase (Postgres) for users, profiles, forum, newsletter, Pro members and rate limits",
      ],
      [
        "Also",
        "Buttondown newsletter, Sentry error monitoring, Umami analytics, Vercel hosting and Speed Insights",
      ],
    ],
  },
  {
    slug: "simply-islands",
    name: "Simply Islands",
    url: "https://simply-islands.vercel.app/",
    status: "wip",
    summary:
      "A redesign of a luxury villa rental website covering the Caribbean, Greece and Mallorca, built to bring in more direct bookings.",
    built:
      "Villa search by island, dates and guests; destination pages; featured stays; guest testimonials; “The Island Briefing” blog and newsletter sign-up.",
    role: "I’ve run Simply Islands’ social media and website content since 2021. This is my rebuild of their site with Claude Code.",
    tags: ["Claude Code", "Next.js", "Vercel", "CRO"],
  },
  {
    slug: "alex-genzini",
    name: "Alexandra Genzini – Audio Producer",
    url: "https://alexgenzini.com/",
    summary:
      "A bilingual (IT/EN) portfolio site for a Rome-based audio producer and sound designer.",
    built:
      "Filterable list of works (short forms, audio documentaries, series, live installations), news section, bio and contact.",
    role: "Design and build, live client site.",
    tags: ["Claude Code", "Bilingual IT/EN", "Client work"],
  },
  {
    slug: "navia",
    name: "Navia – Electric boats",
    url: "https://www.naviayachts.com/",
    summary:
      "Brand identity, website and social media for an Italian electric-boat startup.",
    built:
      "The full visual identity (logo, colours, materials), the bilingual Squarespace website with product, audience, leasing and fleet-platform pages, and a weekly AI-assisted social content system.",
    role: "Freelance brand, web & social partner since 2025.",
    tags: ["Branding", "Squarespace", "Social media", "Claude"],
  },
];
