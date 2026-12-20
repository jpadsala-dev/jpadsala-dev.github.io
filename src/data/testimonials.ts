// PLACEHOLDER / SAMPLE TESTIMONIALS for the service-first portfolio experiment.
// Replace these sample quotes with real client testimonials (and confirm permission
// to publish names, roles, and company names) before publishing to production.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectType: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Jay took our Figma flows to a working iOS and Android beta in five weeks. Having one engineer own both the Flutter client and the backend API meant zero handoff delays when we iterated on onboarding after user testing.',
    name: 'Aarav Mehta',
    role: 'Co-founder',
    company: 'Northline Labs',
    projectType: 'MVP Launch · iOS & Android',
  },
  {
    quote:
      'We brought Jay in to stabilize a sluggish release before our Q3 launch. He untangled state management, cut cold-start time noticeably, and guided both App Store and Play Store submissions to 99.6% crash-free sessions.',
    name: 'Hannah Lindqvist',
    role: 'Product Lead',
    company: 'Kestrel Health',
    projectType: 'App Stabilization & Store Release',
  },
  {
    quote:
      'BLE pairing and background sync are usually where mobile projects stall. Jay delivered a reliable device provisioning flow on the first milestone and documented the architecture cleanly enough for our internal team to extend.',
    name: 'Daniel Okafor',
    role: 'Engineering Director',
    company: 'Fieldwork Digital',
    projectType: 'IoT & Hardware Integration',
  },
];

/** Single source of truth for all text content rendered in Testimonials.astro. */
export const testimonialsSection = {
  eyebrow: 'Client feedback',
  title: 'What teams say after shipping',
  lead: 'Notes from founders, product leads, and agency partners on delivery speed, stability, and store launches.',
  items: testimonials,
};
