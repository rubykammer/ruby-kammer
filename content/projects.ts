// All the text for the "Selected work" section lives here.
// Edit freely: the cards update automatically.

export type Project = {
  slug: string; // matches the screenshot in /public/work/<slug>.png
  name: string;
  url: string;
  badge?: string; // small label over the screenshot, e.g. "Redesign in progress"
  summary: string;
  built: string;
  role: string;
  tags: string[];
  note?: string; // small line under the card text, e.g. where it was built
  /** Optional "How it works" panel: [label, description] pairs. */
  howItWorks?: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "menstrual-group",
    name: "The Menstrual Group",
    url: "https://the-menstrual-group.vercel.app/",
    summary:
      "A full-stack health education platform I designed and built: interactive cycle diagram, members' forum, shop and paid Pro tier, plus two AI features.",
    built:
      "An interactive four-phase cycle diagram, blog, glossary, quiz and myths section with NHS sources, a members' forum, a shop and a paid Pro subscription, plus an AI chat assistant and message helper.",
    role: "Concept, UX/UI design and full build.",
    tags: ["Gemini", "Stripe", "Supabase", "Google sign-in", "Next.js", "Vercel"],
    note: "Built during SheCodes AI Pro, 2026",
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
    badge: "Redesign in progress",
    summary:
      "A redesign of a luxury villa rental website covering the Caribbean, Greece and Mallorca, designed to bring in more direct bookings.",
    built:
      "Villa search by island, dates and guests; a destination page for every island; and a direct-booking journey that takes guests from first search to enquiry without a third-party booking site.",
    role: "UX/UI redesign and build with Claude Code.",
    tags: ["UX/UI design", "Claude Code", "Next.js", "Vercel"],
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
      "Brand identity and website for an Italian electric-boat startup.",
    built:
      "The full visual identity (logo, colours, materials) and the bilingual Squarespace website, with product, audience, leasing and fleet-platform pages.",
    role: "Freelance brand and web designer since 2025.",
    tags: ["Branding", "Web design", "Squarespace", "Bilingual IT/EN"],
  },
];
