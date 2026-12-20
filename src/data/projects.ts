// Concept work & interactive prototypes. Employer / client apps belong in profile.ts → experience.
//
// Each entry automatically gets:
//   • a card in the "Concept work" section of the home page
//   • its own detail page at /projects/<slug>

import { profile } from './profile';

export type ProjectSlide = {
  src: string; // path under /public, e.g. '/projects/halte/problem-goals.png'
  alt: string;
};

export type Project = {
  slug: string; // url-safe, e.g. 'halte'
  title: string;
  tagline: string; // one sentence for the card
  summary: string; // a short paragraph for the project page
  role?: string;
  stack: string[]; // e.g. ['Flutter', 'Riverpod', 'Drift']
  highlights: string[]; // what was interesting / hard, one line each
  year: string;
  links?: { source?: string; demo?: string; playStore?: string; appStore?: string };
  image?: string; // path under /public, e.g. '/projects/halte/cover.png'
  imageAlt?: string;
  gallery?: ProjectSlide[];
};

export const projects: Project[] = [
  {
    slug: 'halte',
    title: 'Halte',
    tagline:
      'Scenic rail trip planner with flexible-date fare search, group cost splitting, and offline rerouting.',
    summary:
      'A concept app for planning multi-stop scenic rail trips, designed with a full product flow and a custom design system inspired by departure boards and paper tickets. Covers flexible-date fare search, a drag-to-reorder itinerary, live ticket and platform status, group cost splitting, and offline rerouting when a train is delayed or signal drops.',
    role: 'Flutter Developer',
    stack: ['Flutter', 'Riverpod', 'GoRouter', 'NestJS', 'PostgreSQL', 'Offline Sync'],
    highlights: [
      'Flexible-date fare grid and drag-to-reorder timeline combining rail legs, stays, and experiences',
      'Live ticket and platform status with offline-ready tickets and delay rerouting when signal drops',
      'Group cost splitting by leg that nets balances into the fewest possible transfers',
    ],
    year: '2026',
    image: '/projects/halte/cover.png',
    imageAlt:
      'Halte scenic rail trip planner mobile app screens showing route planning and a live Bernina Express ticket',
    gallery: [
      {
        src: '/projects/halte/problem-goals.png',
        alt: 'Halte case study slide covering the problem statement and product goals for multi-stop scenic rail trips',
      },
      {
        src: '/projects/halte/flow-features.png',
        alt: 'Halte user flow and key features including flex fare grid, drag-to-build timeline, group ledger, and offline delay mode',
      },
      {
        src: '/projects/halte/design-system.png',
        alt: 'Halte timetable-inspired design system, typography, rail-signage icons, and Flutter plus NestJS architecture',
      },
    ],
  },
  {
    slug: 'kerb',
    title: 'Kerb',
    tagline:
      'Local second-hand furniture marketplace with size-aware search, fair offers, and tracked van handovers.',
    summary:
      "A concept local marketplace for buying and selling pre-loved furniture. Size-aware search filters out pieces that will not clear the buyer's doorway or lift, paired with condition reports, structured offers and counter-offers, photo-assisted listing creation, and tracked van handover with escrow payment.",
    role: 'Flutter Developer',
    stack: ['Flutter', 'Riverpod', 'GoRouter', 'NestJS', 'PostgreSQL', 'PostGIS', 'WebSockets'],
    highlights: [
      'Size-aware search that checks doorway and lift clearance before showing listings',
      'Structured offers and counter-offers with nearby price bands and 24-hour expiry',
      'Photo-assisted listing drafts and tracked van handovers backed by escrow payouts',
    ],
    year: '2026',
    image: '/projects/kerb/cover.png',
    imageAlt:
      'Kerb pre-loved furniture marketplace app screens showing local listings and a tufted leather armchair detail view with fit check',
    gallery: [
      {
        src: '/projects/kerb/problem-goals.png',
        alt: 'Kerb case study slide outlining second-hand furniture buying challenges and product goals',
      },
      {
        src: '/projects/kerb/flow-features.png',
        alt: 'Kerb buyer and seller journeys with size-aware search, structured counter-offers, quick listing flow, and edge states',
      },
      {
        src: '/projects/kerb/design-system.png',
        alt: 'Kerb design system palette, typography, components, and proposed Flutter, NestJS, and PostGIS architecture',
      },
    ],
  },
  {
    slug: 'second-wind',
    title: 'Second Wind',
    tagline:
      'Adaptive strength journal that adjusts each workout to your sleep, soreness, and readiness.',
    summary:
      'A concept fitness app that adapts each strength session to how the lifter feels that day. Users complete a quick readiness check-in, receive an adjusted workout with clear reasons for every change, flag pain for safe exercise swaps, log sets offline, and have their week reshuffled automatically after a missed day.',
    role: 'Flutter Developer',
    stack: ['Flutter', 'Riverpod', 'Drift', 'NestJS', 'PostgreSQL', 'HealthKit'],
    highlights: [
      '20-second readiness check-in that adapts volume, load, or movements and explains every adjustment',
      'Pain-flag workflow that swaps irritating exercises safely and offline-first set logging via Drift',
      'Automatic week reshuffling for missed sessions with HealthKit and Health Connect integration',
    ],
    year: '2026',
    image: '/projects/second-wind/cover.png',
    imageAlt:
      'Second Wind adaptive strength training app screens showing live set logging and an adapted lower-body workout session',
    gallery: [
      {
        src: '/projects/second-wind/problem-goals.png',
        alt: 'Second Wind case study slide covering the problem, target lifters, goals, and design principles',
      },
      {
        src: '/projects/second-wind/flow-features.png',
        alt: 'Second Wind core loop and edge-state screens for pain flags, missed sessions, and offline set logging',
      },
      {
        src: '/projects/second-wind/design-system.png',
        alt: 'Second Wind colour-block design system, typography, components, and Flutter plus Drift and NestJS stack',
      },
    ],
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
  caseStudyHeading: 'Case study',
};
