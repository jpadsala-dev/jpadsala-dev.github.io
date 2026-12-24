// Audience switcher data grounded strictly in Jay's real background (profile.ts & services.ts).

export type AudienceTab = {
  id: string;
  label: string;
  accent: string;
  badge: string;
  headline: string;
  summary: string;
  outcomes: string[];
  timelineLabel: string;
  timeline: string;
  fitLabel: string;
  engagementFit: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export const audienceSection = {
  eyebrow: 'Built for your team',
  titlePrefix: 'What',
  titleSuffix: 'build with me',
  lead: 'One engineer across the Flutter client, Node.js / NestJS backend, and store release pipeline — shaped around how you ship.',
  tablistAriaLabel: 'Choose your team role',
  tabs: [
    {
      id: 'founders',
      label: 'Founders',
      accent: '#7a3dff',
      badge: '0 → 1 Product Launches',
      headline: 'Go from brief or Figma to both stores without handoff bottlenecks',
      summary:
        'I build the Flutter app, wire up the optional Node.js / NestJS backend and API contracts, and take the release through TestFlight, Play Console, and store review.',
      outcomes: [
        'Typical MVP delivered in 3 weeks, with full v1 builds in 4–8 weeks from one Dart codebase',
        'Clean Architecture with BLoC, GoRouter, and ThemeExtensions so v2 features drop in cleanly',
        'Monetisation wired early with RevenueCat, native in-app purchases, or third-party payment gateways',
      ],
      timelineLabel: 'Typical timeline',
      timeline: 'MVP in 3 weeks · 4–8 weeks full launch',
      fitLabel: 'Engagement fit',
      engagementFit: '0 → 1 MVP or Full-Stack Flutter + NestJS Build',
      primaryCta: { label: 'Start a project', href: '#contact' },
      secondaryCta: { label: 'See service scopes', href: '#services' },
    },
    {
      id: 'product-teams',
      label: 'Product Teams',
      accent: '#3b89ff',
      badge: 'Roadmap & Reliability',
      headline: 'Ship roadmap features every week while protecting a 99.5%+ crash-free rate',
      summary:
        'Plug into an existing mobile roadmap with predictable delivery, profiled UI performance, widget and unit test coverage, and zero drama on release days.',
      outcomes: [
        'Weekly feature delivery backed by Firebase Crashlytics monitoring and DevTools profiling',
        'Heavy JSON parsing offloaded to isolates and smooth ThemeExtensions design systems',
        'Offline caching with Hive or Sqflite, real-time Firestore/Socket.IO updates, and push notifications',
      ],
      timelineLabel: 'Typical timeline',
      timeline: 'Monthly retainer · Weekly milestones',
      fitLabel: 'Engagement fit',
      engagementFit: 'Ongoing Feature & Performance Retainer',
      primaryCta: { label: 'Discuss a retainer', href: '#contact' },
      secondaryCta: { label: 'Explore shipped features', href: '#features' },
    },
    {
      id: 'ctos-agencies',
      label: 'CTOs & Agencies',
      accent: '#ff6b00',
      badge: 'Release Rescue & Integrations',
      headline: 'Unblock store rejections, complex SDKs, and full-stack delivery gaps',
      summary:
        'Bring in a senior Flutter engineer who has owned the release pipeline for 15+ production apps and ships native platform channels, BLE/IoT SDKs, and NestJS services.',
      outcomes: [
        'End-to-end App Store Connect and Play Console triage: code signing, provisioning, and policy fixes',
        'Native Android & iOS platform channels for hardware integrations like TTLock BLE/NFC and Maps',
        'Clean specs, typed Dio + Retrofit API contracts, and codebases your internal team can extend',
      ],
      timelineLabel: 'Typical timeline',
      timeline: '1–3 week rescue · 6–12 week full-stack',
      fitLabel: 'Engagement fit',
      engagementFit: 'Store Release Rescue or Full-Stack Build Partner',
      primaryCta: { label: 'Send a technical brief', href: '#contact' },
      secondaryCta: { label: 'Read client case studies', href: '/client-work/' },
    },
  ] satisfies AudienceTab[],
};
