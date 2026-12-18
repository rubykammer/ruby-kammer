// All the Italian text on the site, in the same shape as en.ts.
// Words between *stars* are shown in the iridescent accent (headings) or highlighted (text).
import type { Dictionary } from "./en";

export const it: Dictionary = {
  meta: {
    title: "Second Take Studio — Siti pensati per la tua attività, con cura",
    description:
      "Siti web, landing page e web app su misura per piccole imprese. Prima ascolto, poi curo ogni dettaglio e ti tengo aggiornato dall’inizio al lancio. Lavoro da remoto, in italiano e in inglese.",
    ogLocale: "it_IT",
  },
  a11y: {
    skip: "Vai al contenuto",
    mainNav: "Principale",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    newTab: "(si apre in una nuova scheda)",
    builtWith: "Realizzato con",
    time: "Tempi:",
    step: "Passo",
    // {name} is replaced by the package, skill group or project name
    includes: "Cosa include {name}",
    skills: "Competenze: {name}",
    homepageOf: "Homepage di {name}",
  },
  nav: {
    links: { work: "Lavori", services: "Servizi", process: "Metodo", about: "Lo studio", contact: "Contatti" },
    cta: "Inizia un progetto",
    // label of the language switch, read as "English" by screen readers
    switchTo: "English",
  },
  hero: {
    pill: "Studio di web design · Fatto con cura",
    title: "La tua idea, *presa a cuore.*",
    promise: ["Prima ascolto", "Progetto con cura", "Ti tengo aggiornato"],
    lede: "Mi prendo il tempo di capire la tua attività, poi progetto e realizzo il sito su misura per lei. L’AI mi rende veloce; *la cura per ogni dettaglio, e il dialogo con te a ogni passo,* sono tutti miei.",
    services: ["Design UI/UX", "Landing page", "Siti web", "Web app"],
    location: ["Bilingue IT / EN", "Lavoro da remoto"],
    seeWork: "Guarda i lavori",
    seeServices: "Scopri i servizi",
  },
  work: {
    label: "Lavori selezionati",
    title: "Siti e app che ho progettato, realizzato *e lanciato.*",
    intro:
      "Dalle web app full-stack ai portfolio per clienti e al lancio di nuovi brand: ognuno pensato per portare i visitatori al passo successivo.",
    whatIBuilt: "Cosa ho realizzato",
    myRole: "Il mio ruolo",
    howItWorks: "Come funziona",
    visit: "Visita il sito",
    projects: {
      "menstrual-group": {
        name: "The Menstrual Group",
        summary:
          "Una piattaforma full-stack di educazione alla salute che ho progettato e sviluppato: diagramma interattivo del ciclo, forum per i membri, shop e abbonamento Pro a pagamento, più due funzioni di AI.",
        built:
          "Un diagramma interattivo del ciclo in quattro fasi, blog, glossario, quiz e una sezione sui falsi miti con fonti NHS, un forum per i membri, uno shop e un abbonamento Pro a pagamento, più un assistente in chat basato sull’AI e un aiuto per scrivere i messaggi.",
        role: "Concept, design UX/UI e sviluppo completo.",
        tags: ["Gemini", "Stripe", "Supabase", "Accesso con Google", "Next.js", "Vercel"],
        note: "Realizzato durante SheCodes AI Pro, 2026",
        howItWorks: [
          [
            "AI",
            "L’assistente in chat “Ask AuntFlo” e l’aiuto per i messaggi “Help me say it”, basati su Google Gemini, con un modello di riserva e un limite di utilizzo giornaliero",
          ],
          [
            "Pagamenti",
            "Stripe Checkout per lo shop e l’abbonamento Pro, con webhook che confermano i pagamenti (modalità test)",
          ],
          [
            "Accesso",
            "Accesso con Google scritto da zero, con sessioni su cookie firmati, più un’area admin con ruoli e un login con tentativi limitati",
          ],
          ["Database", "Supabase (Postgres) per utenti, profili, forum, newsletter, membri Pro e limiti di utilizzo"],
          [
            "Inoltre",
            "Newsletter con Buttondown, monitoraggio degli errori con Sentry, statistiche con Umami, hosting e Speed Insights su Vercel",
          ],
        ],
      },
      "simply-islands": {
        name: "Simply Islands",
        badge: "Redesign in corso",
        summary:
          "Il redesign di un sito di affitto di ville di lusso ai Caraibi, in Grecia e a Maiorca, pensato per aumentare le prenotazioni dirette.",
        built:
          "Ricerca delle ville per isola, date e ospiti; una pagina dedicata a ogni isola; e un percorso di prenotazione diretta che accompagna gli ospiti dalla prima ricerca alla richiesta, senza passare da portali esterni.",
        role: "Redesign UX/UI e sviluppo con Claude Code.",
        tags: ["Design UX/UI", "Claude Code", "Next.js", "Vercel"],
      },
      "alex-genzini": {
        name: "Alexandra Genzini – Produttrice audio",
        summary: "Un sito portfolio bilingue (IT/EN) per una produttrice audio e sound designer di Roma.",
        built:
          "Elenco dei lavori con filtri (formati brevi, documentari audio, serie, installazioni dal vivo), sezione news, biografia e contatti.",
        role: "Design e sviluppo, sito del cliente online.",
        tags: ["Claude Code", "Bilingue IT/EN", "Progetto per un cliente"],
      },
      navia: {
        name: "Navia – Barche elettriche",
        summary: "Identità di brand e sito web per una startup italiana di barche elettriche.",
        built:
          "L’intera identità visiva (logo, colori, materiali) e il sito bilingue su Squarespace, con pagine su prodotto, pubblico, leasing e piattaforma per flotte.",
        role: "Brand e web designer freelance dal 2025.",
        tags: ["Branding", "Web design", "Squarespace", "Bilingue IT/EN"],
      },
    },
  },
  services: {
    label: "Servizi",
    labelWithPrices: "Servizi e prezzi",
    title: "Cosa posso *realizzare per te.*",
    intro:
      "Ogni progetto inizia con una chiamata gratuita e un preventivo scritto, così sai esattamente cosa ricevi, e quando, prima di cominciare.",
    popular: "Il più richiesto",
    from: "da",
    perMonth: "/mese",
    // same order as the prices in components/Services.tsx
    packages: [
      {
        name: "Landing page",
        time: "1–2 settimane",
        includes: [
          "Una pagina, progettata e realizzata",
          "Mobile-first e veloce",
          "Pulsante per contatti o prenotazioni",
          "SEO di base",
        ],
      },
      {
        name: "Sito web",
        time: "3–4 settimane",
        includes: [
          "5–7 pagine",
          "Design UI su misura, dai wireframe al risultato finale",
          "SEO e Google Analytics",
        ],
      },
      {
        name: "Web app",
        time: "4–8 settimane",
        includes: ["Login e account utente", "Database e area admin", "Pagamenti (Stripe)", "Funzioni AI e chat"],
      },
    ],
    extras: [
      {
        name: "Redesign UX",
        time: "2 settimane",
        text: "Un’analisi del tuo sito attuale, poi il redesign delle pagine principali, così i visitatori trovano subito quello che cercano.",
      },
      {
        name: "Piano di assistenza",
        time: "Continuativo",
        text: "Hosting, aggiornamenti, sicurezza e 1 ora al mese di piccole modifiche.",
      },
    ],
    priceNote: "Prezzi in euro, IVA non applicabile (regime forfettario). Extra:",
    priceExtras: ["pagina aggiuntiva €250", "copywriting €80/pagina", "lavoro extra €45/ora"],
  },
  process: {
    label: "Metodo",
    title: "Come funziona *un progetto.*",
    intro: "Quattro passaggi chiari, e a ognuno ti tengo aggiornato.",
    // same order as the icons in components/Process.tsx
    steps: [
      {
        title: "Chiamata gratuita",
        text: "30 minuti in cui soprattutto ascolto: la tua attività, i tuoi clienti e cosa deve fare il sito.",
      },
      { title: "Preventivo fisso", text: "Cosa è incluso, prezzo e tempi, tutto per iscritto. 50% per iniziare." },
      {
        title: "Design e sviluppo",
        text: "Prima i wireframe, poi il sito vero e proprio. Lo vedi prendere forma passo dopo passo, con due giri di modifiche inclusi.",
      },
      {
        title: "Lancio e assistenza",
        text: "Metto il sito online, configuro le statistiche e tu saldi il restante 50%. Poi, se vuoi, un piano di assistenza.",
      },
    ],
  },
  skills: {
    label: "Competenze",
    title: "Strumenti *e* competenze.",
    groups: [
      { name: "Design", items: ["UI/UX", "Wireframe", "Prototipi", "Design responsive", "Branding (Figma, Canva)"] },
      { name: "Sviluppo", items: ["Claude Code", "HTML", "CSS", "JavaScript", "React", "Next.js", "Squarespace"] },
      {
        name: "Integrazioni",
        items: ["Pagamenti con Stripe", "Database Supabase", "Accesso con Google", "Funzioni AI (Gemini, Claude)"],
      },
      { name: "Lancio", items: ["Hosting su Vercel", "SEO", "Google Analytics", "Prestazioni"] },
      { name: "Lingue", items: ["Inglese (madrelingua)", "Italiano (fluente)"] },
    ],
  },
  about: {
    label: "Lo studio",
    title: "Chi c’è *dietro lo studio.*",
    byline: "di Ruby Rachel",
    photoAlt: "Ritratto di Ruby Rachel",
    paragraphs: [
      "*Second Take Studio* è lo studio di web design di Ruby Rachel. Il nome dice tutto: tu mi porti la tua attività, io la prendo a cuore e le do un secondo sguardo attento, poi progetto un sito che le somigli davvero.",
      "Con Claude Code passo dall’idea al sito online in settimane, non in mesi, ma l’AI non sostituisce il ragionamento. Controllo ogni dettaglio a mano e ti tengo coinvolto dalla prima chiamata al lancio, così sul tuo sito nulla arriva a sorpresa.",
      "Da cinque anni lavoro da remoto con brand di viaggi di lusso e una startup di barche elettriche, quindi so cosa serve per trasformare i visitatori in clienti. Lavoro in italiano e in inglese.",
    ],
  },
  contact: {
    label: "Contatti",
    title: "Raccontami *il tuo progetto*",
    text: "Scrivimi due righe su ciò che ti serve. Ti rispondo entro due giorni lavorativi con i prossimi passi e un orario per una chiamata gratuita.",
    email: "Scrivimi",
    emailSubject: "Nuovo progetto – Second Take Studio",
  },
  footer: {
    builtWith: "Fatto con cura",
    backToTop: "Torna su ↑",
  },
};
