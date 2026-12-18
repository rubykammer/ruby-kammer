// All the English text on the site. The Italian version, with the same shape, is in it.ts.
// Words between *stars* are shown in the iridescent accent (headings) or highlighted (text).

export const en = {
  meta: {
    title: "Second Take Studio — Websites designed around your business, with care",
    description:
      "Custom websites, landing pages and web apps for small businesses. I listen first, design every detail with care, and keep you in the loop from start to launch. Working remotely, in English and Italian.",
    ogLocale: "en_GB",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    newTab: "(opens in a new tab)",
    builtWith: "Built with",
    time: "Time:",
    step: "Step",
    // {name} is replaced by the package, skill group or project name
    includes: "{name} includes",
    skills: "{name} skills",
    homepageOf: "Homepage of {name}",
  },
  nav: {
    links: { work: "Work", services: "Services", process: "Process", about: "About", contact: "Contact" },
    cta: "Start a project",
    // label of the language switch, read as "Italiano" by screen readers
    switchTo: "Italiano",
  },
  hero: {
    pill: "Web design studio · Made with care",
    title: "Your idea, *taken on board.*",
    // three short steps on the brand card
    promise: ["Listen first", "Design with care", "Keep you in the loop"],
    lede: "I take the time to understand your business, then design and build your site around it. AI makes me fast; *the care in every detail, and talking with you at every step,* is all me.",
    services: ["UI/UX design", "Landing pages", "Websites", "Web apps"],
    location: ["Bilingual EN / IT", "Working remotely"],
    seeWork: "See my work",
    seeServices: "See services",
  },
  work: {
    label: "Selected work",
    title: "Sites and apps I’ve designed, built *and launched.*",
    intro:
      "From full-stack web apps to client portfolios and brand launches, each one built to get visitors to take the next step.",
    whatIBuilt: "What I built",
    myRole: "My role",
    howItWorks: "How it works",
    visit: "Visit site",
    projects: {
      "menstrual-group": {
        name: "The Menstrual Group",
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
          ["Database", "Supabase (Postgres) for users, profiles, forum, newsletter, Pro members and rate limits"],
          ["Also", "Buttondown newsletter, Sentry error monitoring, Umami analytics, Vercel hosting and Speed Insights"],
        ] as [string, string][],
      },
      "simply-islands": {
        name: "Simply Islands",
        badge: "Redesign in progress",
        summary:
          "A redesign of a luxury villa rental website covering the Caribbean, Greece and Mallorca, designed to bring in more direct bookings.",
        built:
          "Villa search by island, dates and guests; a destination page for every island; and a direct-booking journey that takes guests from first search to enquiry without a third-party booking site.",
        role: "UX/UI redesign and build with Claude Code.",
        tags: ["UX/UI design", "Claude Code", "Next.js", "Vercel"],
      },
      "alex-genzini": {
        name: "Alexandra Genzini – Audio Producer",
        summary: "A bilingual (IT/EN) portfolio site for a Rome-based audio producer and sound designer.",
        built:
          "Filterable list of works (short forms, audio documentaries, series, live installations), news section, bio and contact.",
        role: "Design and build, live client site.",
        tags: ["Claude Code", "Bilingual IT/EN", "Client work"],
      },
      navia: {
        name: "Navia – Electric boats",
        summary: "Brand identity and website for an Italian electric-boat startup.",
        built:
          "The full visual identity (logo, colours, materials) and the bilingual Squarespace website, with product, audience, leasing and fleet-platform pages.",
        role: "Freelance brand and web designer since 2025.",
        tags: ["Branding", "Web design", "Squarespace", "Bilingual IT/EN"],
      },
    } as Record<string, ProjectText>,
  },
  services: {
    label: "Services",
    labelWithPrices: "Services & prices",
    title: "What I can *build for you.*",
    intro:
      "Every project starts with a free call and a written quote, so you know exactly what you’re getting, and when, before anything begins.",
    popular: "Most popular",
    from: "from",
    perMonth: "/month",
    // same order as the prices in components/Services.tsx
    packages: [
      {
        name: "Landing Page",
        time: "1–2 weeks",
        includes: ["One page, designed and built", "Mobile-first and fast", "Contact or booking button", "Basic SEO"],
      },
      {
        name: "Website",
        time: "3–4 weeks",
        includes: [
          "5–7 pages",
          "Custom UI design, from wireframes to final",
          "SEO and Google Analytics",
        ],
      },
      {
        name: "Web App",
        time: "4–8 weeks",
        includes: ["Logins and accounts", "Database and admin area", "Payments (Stripe)", "AI features and chat"],
      },
    ],
    extras: [
      {
        name: "UX Redesign",
        time: "2 weeks",
        text: "A review of your current site, then a redesign of the key pages so visitors find what they need.",
      },
      {
        name: "Care plan",
        time: "Ongoing",
        text: "Hosting, updates, security and 1 hour of small edits each month.",
      },
    ],
    priceNote: "Prices in euro, VAT not applicable (Italian flat-rate regime). Extras:",
    priceExtras: ["extra page €250", "copywriting €80/page", "extra work €45/hour"],
  },
  process: {
    label: "Process",
    title: "How a project *works.*",
    intro: "Four clear steps, and you’ll hear from me at every one of them.",
    // same order as the icons in components/Process.tsx
    steps: [
      { title: "Free call", text: "30 minutes where I mostly listen: your business, your customers and what the site needs to do." },
      { title: "Fixed quote", text: "Scope, price and timeline in writing. 50% to start." },
      {
        title: "Design & build",
        text: "Wireframes, then the real site. You see it take shape as we go, with two rounds of changes included.",
      },
      {
        title: "Launch & care",
        text: "I put it live, set up analytics, and you pay the remaining 50%. Optional care plan after.",
      },
    ],
  },
  skills: {
    label: "Skills",
    title: "Tools *&* skills.",
    groups: [
      { name: "Design", items: ["UI/UX", "Wireframes", "Prototypes", "Responsive design", "Branding (Figma, Canva)"] },
      { name: "Build", items: ["Claude Code", "HTML", "CSS", "JavaScript", "React", "Next.js", "Squarespace"] },
      {
        name: "Integrations",
        items: ["Stripe payments", "Supabase databases", "Google sign-in", "AI features (Gemini, Claude)"],
      },
      { name: "Launch", items: ["Vercel hosting", "SEO", "Google Analytics", "Performance"] },
      { name: "Languages", items: ["English (native)", "Italian (fluent)"] },
    ],
  },
  about: {
    label: "About",
    title: "About *the studio.*",
    byline: "by Ruby Rachel",
    photoAlt: "Portrait of Ruby Rachel",
    paragraphs: [
      "*Second Take Studio* is the web design studio of Ruby Rachel. The name is the idea: you bring me your business, I take it on board and give it a careful second look, then design a site that truly fits it.",
      "I use Claude Code to build in weeks, not months, but AI doesn’t replace the thinking. I check every detail by hand and keep you in the loop from the first call to launch, so nothing on your site comes as a surprise.",
      "I’ve spent five years working remotely with luxury travel brands and an electric-boat startup, so I know what it takes to turn visitors into customers. I work in English and Italian.",
    ],
  },
  contact: {
    label: "Contact",
    title: "Tell me about *your project*",
    text: "Send me a few lines about what you need. I’ll reply within two working days with next steps and a time for a free call.",
    email: "Email me",
    emailSubject: "New project – Second Take Studio",
  },
  footer: {
    builtWith: "Made with care",
    backToTop: "Back to top ↑",
  },
};

export type ProjectText = {
  name: string;
  badge?: string; // small label over the screenshot
  summary: string;
  built: string;
  role: string;
  tags: string[];
  note?: string; // small line under the tags
  howItWorks?: [string, string][]; // optional "How it works" panel
};

export type Dictionary = typeof en;
