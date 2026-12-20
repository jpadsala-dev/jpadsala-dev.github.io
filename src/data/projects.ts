// Concept work & interactive prototypes. Employer / client apps belong in profile.ts → experience.
//
// PLACEHOLDER CONCEPT ENTRIES BELOW:
// These 3 entries are structured placeholders for the service-first portfolio experiment.
// Drop real cover images into /public/projects/ and uncomment each `image` field when ready.
//
// Each entry automatically gets:
//   • a card in the "Concept work" section of the home page
//   • its own detail page at /projects/<slug>

import { profile } from './profile';

export type Project = {
  slug: string; // url-safe, e.g. 'ledger-pulse'
  title: string;
  tagline: string; // one sentence for the card
  summary: string; // a short paragraph for the project page
  stack: string[]; // e.g. ['Flutter', 'BLoC', 'Drift']
  highlights: string[]; // what was interesting / hard, one line each
  year: string;
  links?: { source?: string; demo?: string; playStore?: string; appStore?: string };
  image?: string; // path under /public, e.g. '/projects/ledger-pulse.png'
};

export const projects: Project[] = [
  {
    slug: 'ledger-pulse',
    title: 'LedgerPulse',
    tagline:
      'Multi-currency expense tracker concept with instant receipt splitting and offline-first sync.',
    summary:
      'A personal finance and shared-expense Flutter prototype designed around fast one-handed entry, live FX conversion, and clear cash-flow charts that work seamlessly without a network connection.',
    stack: ['Flutter', 'Riverpod', 'Drift', 'CustomPaint'],
    highlights: [
      'Offline-first local SQLite ledger with deterministic conflict resolution',
      'Interactive 60fps spending charts built with CustomPaint and implicit animations',
      'Instant multi-currency conversion and split-bill settlement flows',
    ],
    year: '2026',
    // image: '/projects/ledger-pulse.png',
  },
  {
    slug: 'hearth-iot',
    title: 'Hearth OS',
    tagline:
      'Smart-home control hub concept for BLE/Wi-Fi device provisioning, scenes, and energy schedules.',
    summary:
      'An IoT companion app concept focused on making hardware onboarding effortless. Covers BLE discovery, Wi-Fi credential handoff, low-latency room controls, and live energy telemetry.',
    stack: ['Flutter', 'BLoC', 'BLE', 'MQTT'],
    highlights: [
      'Guided BLE-to-Wi-Fi provisioning flow with clear recovery states for dropped handshakes',
      'Real-time MQTT device state updates with optimistic UI toggles and haptic feedback',
      'Custom radial thermostat and dimmer controls tuned for one-thumb use',
    ],
    year: '2026',
    // image: '/projects/hearth-iot.png',
  },
  {
    slug: 'atelier-stay',
    title: 'Atelier Stay',
    tagline:
      'Boutique booking and concierge commerce concept with frictionless date picking and checkout.',
    summary:
      'A hospitality and local-experience booking prototype exploring high-craft visual hierarchy, map-synchronized property discovery, and a three-step checkout flow with Apple Pay and Google Pay patterns.',
    stack: ['Flutter', 'GoRouter', 'Stripe', 'REST API'],
    highlights: [
      'Split map-and-sheet browsing with smooth gesture-driven transitions',
      'Availability calendar with dynamic nightly pricing and instant fee breakdown',
      'Deep-linked booking confirmations and offline itinerary access',
    ],
    year: '2026',
    // image: '/projects/atelier-stay.png',
  },
];

/** Home page Personal work section. Follows `projects`, so the first demo brings it back. Set this to `true` to show the empty state instead. */
export const showPersonalWork = projects.length > 0;

/** Single source of truth for all text content rendered in Projects.astro. */
export const projectsSection = {
  eyebrow: 'Concept work',
  title: 'Selected concepts & prototypes',
  lead: 'Product concepts and interactive Flutter builds exploring UI craft, architecture, and real-world flows.',
  items: projects,
  emptyState: {
    title: 'The first concepts are on the workbench.',
    body: "I'm putting together interactive Flutter concepts to publish here. Until they land, my production work built for employers and their clients is under Experience.",
    cta: {
      label: 'See experience',
      href: '#experience',
    },
  },
  mediaBadge: 'Concept preview',
  cardCta: {
    label: 'Read the write-up',
    srPrefix: ' about ',
  },
};

/** Single source of truth for all static text content rendered in projects/[slug].astro. */
export const projectDetailPage = {
  titleSuffix: ` | ${profile.name}`,
  backLink: {
    label: '← All concept work',
    href: '/#work',
  },
  metaCategory: 'Concept work',
  linkLabels: {
    source: 'Source code',
    demo: 'Live demo',
    playStore: 'Google Play',
    appStore: 'App Store',
  },
  screenshotAltPrefix: 'Screenshot of ',
  aboutHeading: 'About',
  highlightsHeading: 'Highlights',
  stackHeading: 'Built with',
};
