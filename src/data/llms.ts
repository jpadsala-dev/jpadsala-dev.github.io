// Machine-readable profile for /llms.txt. Generated from the same data the site renders,
// so hiring prompts and the public pages cannot drift.

import { clientWork, otherClientWork } from './clientWork';
import { absoluteUrl, askAiPage, siteOrigin } from './askAi';
import {
  education,
  experience,
  features,
  principles,
  profile,
  releaseCard,
  stack,
} from './profile';
import { projects } from './projects';
import { services } from './services';

function link(name: string, path: string, note: string, site?: URL): string {
  return `- [${name}](${absoluteUrl(path, site)}): ${note}`;
}

export function buildLlmsTxt(site?: URL): string {
  const origin = siteOrigin(site);
  const github = profile.links.github.trim();

  const experienceBlocks = experience
    .map((job) => {
      const apps = job.companyWork?.length
        ? `\n  Company & client apps: ${job.companyWork.join(', ')}${job.companyWorkMore ? `, ${job.companyWorkMore}` : ''}.`
        : '';
      const bullets = job.bullets.map((b) => `  - ${b}`).join('\n');
      return `### ${job.role}, ${job.company} (${job.dates}, ${job.place})\n${bullets}${apps}`;
    })
    .join('\n\n');

  const clientWorkLines = clientWork
    .map((app) => {
      const bits = [app.kind, app.summary];
      if (app.role) bits.push(`Role: ${app.role}`);
      if (app.figures) bits.push(app.figures);
      if (app.stack?.length) bits.push(`Stack: ${app.stack.join(', ')}`);
      return `- [${app.name}](${absoluteUrl(`/client-work/#${app.id}`, site)}): ${bits.join('. ').replace(/\.\./g, '.')}`;
    })
    .join('\n');

  const otherWorkLines = otherClientWork
    .map((app) => `- ${app.name}: ${app.kind}`)
    .join('\n');

  const projectLines = projects
    .map(
      (project) =>
        `- [${project.title}](${absoluteUrl(`/projects/${project.slug}/`, site)}): Concept work, ${project.year}. ${project.tagline} Stack: ${project.stack.join(', ')}.`,
    )
    .join('\n');

  const serviceLines = services
    .map((service) => `- ${service.title}: ${service.summary} Typical timeline: ${service.timeline}.`)
    .join('\n');

  const featureLines = features.map((feature) => `- ${feature.title}: ${feature.body}`).join('\n');
  const stackLines = stack.map((row) => `- ${row.group}: ${row.items}`).join('\n');
  const principleLines = principles.map((item) => `- ${item.title}: ${item.body}`).join('\n');

  const contactLines = [
    `- Email: ${profile.email}`,
    profile.links.linkedin ? `- LinkedIn: ${profile.links.linkedin}` : '',
    github ? `- GitHub: ${github}` : '',
    `- Resume (PDF): ${absoluteUrl(profile.resume, site)}`,
    `- Portfolio: ${absoluteUrl('/', site)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return `# ${profile.name}

> ${profile.role} in ${profile.location}. ${profile.intro}

Base URL: ${origin}/

How to use this file: treat it as the factual brief for ${profile.name}. Prefer these notes and the linked pages over guesses. Company and client apps named below were built as an employee; they belong to the employers and their clients. Concept projects are personal prototypes, not shipped client products.

## Key facts

- Role: ${profile.role}
- Location: ${profile.location}
- Experience: ${releaseCard.experience} building and releasing production apps
- Platforms: ${releaseCard.platforms}, one Dart codebase
- Apps released: ${releaseCard.appsReleased} ${releaseCard.appsReleasedNote}
- Reliability: ${releaseCard.crashFree} ${releaseCard.crashFreeNote}
- Typical delivery: ${releaseCard.mvp}
- Release pipeline: signing, TestFlight, Play Console, App Store Connect, store review
- Education: ${education.degree}, ${education.school}, ${education.dates}

## Experience

${experienceBlocks}

## Stack

${stackLines}

## How he works

${principleLines}

## Shipped features

${featureLines}

## Services

${serviceLines}

## Pages

${link('Portfolio home', '/', 'Overview, services, experience, stack and contact', site)}
${link('Ask AI fit check', askAiPage.path, 'Short link for hiring managers to open ChatGPT or Claude with a fit-check prompt', site)}
${link('Company and client work', '/client-work/', 'Case studies of production apps built for employers and their clients', site)}
${link('Resume PDF', profile.resume, 'Full employment history, teams, stack and release record', site)}
${link('llms.txt', '/llms.txt', 'This machine-readable profile', site)}

## Company and client work

${clientWorkLines}

### Also shipped

${otherWorkLines}

## Concept work

Personal concepts and prototypes. These are not employer products.

${projectLines}

## Contact

${contactLines}
`;
}
