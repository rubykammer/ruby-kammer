// The projects in the "Selected work" section, in order.
// Their text (name, summary, tags…) is in content/i18n/en.ts and it.ts, under work.projects.

export type Project = {
  slug: string; // matches the screenshot in /public/work/<slug>.png and the key in the language files
  url: string;
};

export const projects: Project[] = [
  { slug: "menstrual-group", url: "https://the-menstrual-group.vercel.app/" },
  { slug: "simply-islands", url: "https://simply-islands.vercel.app/" },
  { slug: "alex-genzini", url: "https://alexgenzini.com/" },
  { slug: "navia", url: "https://www.naviayachts.com/" },
];
