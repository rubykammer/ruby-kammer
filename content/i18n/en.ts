// All the English text on the site. The Italian version, with the same shape, is in it.ts.
// Words between *stars* are highlighted in body text.

export const en = {
  meta: {
    title: "Second Take Studio | Websites for small businesses, by Ruby Rachel",
    description:
      "I design and build websites, landing pages and web apps for small businesses. Working remotely, in English and Italian.",
    ogLocale: "en_GB",
  },
  // Title (shown before "| Second Take Studio") and description of each page, for Google and link previews
  pages: {
    work: {
      title: "Work: websites and web apps",
      description:
        "Websites, web apps and brand work by Ruby Rachel: a health platform with AI and payments, client portfolio sites and a villa rental redesign.",
    },
    services: {
      title: "Web design services for small businesses",
      description:
        "Landing pages, websites, web apps, UX redesigns and care plans for small businesses, with a free first call, a fixed written quote and clear timelines.",
    },
    about: {
      title: "About Ruby Rachel, web designer and developer",
      description:
        "I’m Ruby, a bilingual web designer and developer working remotely in English and Italian. Second Take Studio is just me, from the first call to launch day.",
    },
    contact: {
      title: "Contact: start a project",
      description:
        "Tell me about your website or web app project. A few lines is plenty, and I reply within two working days, in English or Italian.",
    },
    // after the project name in the page title, e.g. "Navia – Electric boats: case study"
    caseStudy: "case study",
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
    title: "I design and build websites for small businesses.",
    // one line under the wordmark on the brand card
    promise: "Web design and development by Ruby Rachel",
    draft: "Draft",
    lede: "Tell me about your business and I’ll ask a lot of questions before I design anything. You deal with me from the first call to launch day, and you see the site as it comes together.",
    services: ["UI/UX design", "Landing pages", "Websites", "Web apps"],
    location: ["Bilingual EN / IT", "Working remotely"],
    seeWork: "See my work",
    seeServices: "See services",
  },
  work: {
    title: "Recent work",
    intro: "A health platform I built from scratch, two client sites, and a redesign I’m in the middle of.",
    whatIBuilt: "What I built",
    myRole: "My role",
    howItWorks: "How it works",
    visit: "Visit site",
    readMore: "Read more",
    allWork: "All work",
    moreWork: "More work",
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
    title: "Services",
    titleWithPrices: "Services and prices",
    intro: "Every project starts with a free call and a written quote, so you know the price and the dates before we start.",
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
    title: "How a project goes",
    steps: [
      { title: "Free call", text: "30 minutes where I mostly listen: your business, your customers and what the site needs to do." },
      { title: "Fixed quote", text: "Scope, price and timeline in writing. 50% to start." },
      {
        title: "Design & build",
        text: "Wireframes, then the real site. You see it take shape as we go, with two rounds of changes included.",
      },
      {
        title: "Launch",
        text: "I put it live, set up analytics, and you pay the remaining 50%. Optional care plan after.",
      },
    ],
  },
  skills: {
    title: "Tools I use",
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
    title: "About me",
    byline: "by Ruby Rachel",
    photoAlt: "Portrait of Ruby Rachel",
    paragraphs: [
      "I’m Ruby, and Second Take Studio is just me. I design and build every site myself, and I’m who you talk to from the first call to launch day.",
      "The name comes from how I like to work: you bring me your business, and I take a slow second look at it before I start designing.",
      "Before this I spent five years working remotely with luxury travel brands and an electric-boat startup, which taught me a lot about what makes visitors get in touch, and what makes them leave.",
      "I build with Claude Code, so most sites are ready in a few weeks. The design decisions and the checking are mine. I work in English and Italian.",
    ],
  },
  contact: {
    title: "Tell me about your project",
    text: "A few lines about what you need is plenty. I reply within two working days.",
    // shown before the email address
    orWrite: "Or write to",
    email: "Email me",
    emailSubject: "New project – Second Take Studio",
  },
  footer: {
    pagesNav: "Site pages",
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
