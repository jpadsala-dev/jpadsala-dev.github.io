// Personal demo projects ONLY. Employer / client apps belong in clientWork.ts.
//
// Add a project by appending an object below. Each one gets:
//   • a card in the "Personal work" section of the home page
//   • its own page at /projects/<slug>
// While this list is empty, the home page hides that section (the empty state
// still lives in Projects.astro). Adding a project shows it again.

export type Project = {
  slug: string; // url-safe, e.g. 'habit-tracker'
  title: string;
  tagline: string; // one sentence for the card
  summary: string; // a short paragraph for the project page
  stack: string[]; // e.g. ['Flutter', 'BLoC', 'Hive']
  highlights: string[]; // what was interesting / hard, one line each
  year: string;
  links?: { source?: string; demo?: string; playStore?: string; appStore?: string };
  image?: string; // path under /public, e.g. '/projects/habit-tracker.png'
};

export const projects: Project[] = [
  // {
  //   slug: 'example-app',
  //   title: 'Example App',
  //   tagline: 'What it does, in one sentence.',
  //   summary: 'Why you built it and what problem it solves.',
  //   stack: ['Flutter', 'BLoC', 'GoRouter'],
  //   highlights: ['Offline-first sync with Hive', 'Custom animated charts with CustomPaint'],
  //   year: '2026',
  //   links: { source: 'https://github.com/…', demo: 'https://…' },
  //   image: '/projects/example-app.png',
  // },
];

/** Home page Personal work section. Follows `projects`, so the first demo brings it back. Set this to `true` to show the empty state instead. */
export const showPersonalWork = projects.length > 0;
