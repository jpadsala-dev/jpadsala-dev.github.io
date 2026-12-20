// Service-first portfolio experiment: focused client & freelance offerings
// grounded in Jay's production Flutter, NestJS, and store-release background.

export type Service = {
  tag: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
};

export const services: Service[] = [
  {
    tag: '0 → 1 Build',
    title: 'MVP & Cross-Platform App Development',
    summary:
      'Go from product brief or Figma designs to a production iOS and Android app built on one maintainable Dart codebase.',
    deliverables: [
      'Clean Architecture with BLoC, GoRouter & dependency injection',
      'Custom design system on ThemeExtensions with smooth animations',
      'Firebase Auth, Cloud Messaging, Crashlytics & local caching',
      'End-to-end TestFlight and Google Play Console launch',
    ],
    timeline: '4–8 weeks',
    idealFor: 'Founders & product teams launching a new app',
  },
  {
    tag: 'Full-Stack',
    title: 'Full-Stack Flutter + NestJS Builds',
    summary:
      'Mobile app and backend engineered together, with clear API contracts, real-time sync, and monetisation wired cleanly from day one.',
    deliverables: [
      'Flutter client paired with a Node.js / NestJS REST or Socket.IO API',
      'Typed networking & offline sync with Dio, Retrofit and Hive',
      'In-app purchases, subscriptions (RevenueCat) & payment gateways',
      'Role-based access, OAuth 2.0 sign-in & encrypted local storage',
    ],
    timeline: '6–12 weeks',
    idealFor: 'Products that need both the mobile app and custom backend',
  },
  {
    tag: 'Launch & Rescue',
    title: 'App Store / Play Store Release & Rescue',
    summary:
      'Unblock a stalled build, resolve Apple or Google review rejections, and stabilise crash-prone code before users notice.',
    deliverables: [
      'Code signing, provisioning profiles, TestFlight & Play Console setup',
      'App Store & Play Store rejection triage and policy fixes',
      'Crashlytics debugging and DevTools performance profiling',
      'Isolate offloading for heavy parsing and jank-free scrolling',
    ],
    timeline: '1–3 weeks',
    idealFor: 'Teams stuck in store review or fighting production crashes',
  },
  {
    tag: 'Retainer',
    title: 'Ongoing Feature & Performance Retainer',
    summary:
      'Dedicated mobile engineering after launch to ship roadmap features, keep dependencies current, and protect a 99.5%+ crash-free rate.',
    deliverables: [
      'Weekly feature delivery with widget & unit test coverage',
      'Native platform channels, maps, IoT SDKs & third-party integrations',
      'Flutter/SDK upgrades, accessibility checks & store release management',
      'Direct async communication and predictable monthly capacity',
    ],
    timeline: 'Monthly',
    idealFor: 'Live apps iterating with active users and growing roadmaps',
  },
];

/** Single source of truth for all text content rendered in Services.astro. */
export const servicesSection = {
  eyebrow: 'Services',
  title: 'How we can work together',
  lead: 'Focused Flutter and full-stack engagements, from first release to custom software builds and store rescue, built on the same habits behind 15+ shipped apps.',
  items: services,
  deliverablesAriaPrefix: "What's included in ",
  idealForLabel: 'Best for',
  cardCta: {
    label: 'Discuss scope',
    href: '#contact',
  },
  footer: {
    text: 'Not sure which engagement fits? Send a short brief with your platform goals and timeline.',
    cta: {
      label: 'Start a project',
      href: '#contact',
    },
  },
};
