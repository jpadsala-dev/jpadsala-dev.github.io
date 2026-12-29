// Ask AI: hiring managers open ChatGPT or Claude with a prompt that reads this site,
// then paste the job description. Keep the prompt short so the deep links stay reliable.

import { profile } from './profile';

const FALLBACK_SITE = 'https://jpadsala-dev.github.io';

export function siteOrigin(site?: URL): string {
  return (site ?? new URL(FALLBACK_SITE)).origin;
}

export function absoluteUrl(path: string, site?: URL): string {
  return new URL(path, `${siteOrigin(site)}/`).href;
}

/** Sources the model should read before judging fit. Order is intentional. */
export function askAiSources(site?: URL) {
  return {
    llms: absoluteUrl('/llms.txt', site),
    portfolio: absoluteUrl('/', site),
    resume: absoluteUrl(profile.resume, site),
    clientWork: absoluteUrl('/client-work/', site),
    linkedin: profile.links.linkedin,
  };
}

export function buildAskAiPrompt(site?: URL): string {
  const sources = askAiSources(site);
  const lines = [
    `I am hiring and want an evidence-based assessment of whether ${profile.name} is a fit for a role.`,
    '',
    'Read these sources and use only what they say:',
    `- ${sources.llms}`,
    `- ${sources.portfolio}`,
    `- ${sources.resume}`,
    `- ${sources.clientWork}`,
  ];

  if (sources.linkedin) {
    lines.push(`- ${sources.linkedin}`);
  }

  lines.push(
    '',
    'If a source cannot be opened, say which one failed and continue with the rest. Do not invent employers, dates, apps, or metrics. Apps listed as company or client work belong to his employers and their clients, not to him personally.',
    '',
    'Then ask me to paste the job description. After I paste it, reply with:',
    '1. A fit rating (strong / partial / weak) and a short rationale',
    '2. Requirements he clearly meets, each with evidence from the sources',
    '3. Gaps, risks, or unknowns',
    '4. Interview questions that would verify the fit',
    '',
    'Be specific and skeptical. Do not flatter.',
  );

  return lines.join('\n');
}

export function askAiLinks(site?: URL) {
  const prompt = buildAskAiPrompt(site);
  const q = encodeURIComponent(prompt);
  return {
    prompt,
    // hints=search turns on ChatGPT web search so it can fetch the sources.
    chatgpt: `https://chatgpt.com/?hints=search&q=${q}`,
    claude: `https://claude.ai/new?q=${q}`,
  };
}

/** Short proposal URL. GitHub Pages serves this as /ask/. */
export const askAiPage = {
  path: '/ask/',
  aliasPath: '/fit/',
  pageTitle: `Ask AI if ${profile.name} is a fit`,
  pageDescription: `Open ChatGPT or Claude with a prompt that reads ${profile.name}'s portfolio and resume, then paste the job description for a fit assessment.`,
  portfolioCta: 'View the full portfolio',
  portfolioHref: '/',
};

/** Copy rendered in AskAI.astro. */
export const askAiSection = {
  id: 'ask-ai',
  tag: 'Hiring',
  title: "Ask AI if I'm a fit for your role",
  lead: 'Open ChatGPT or Claude with a prompt that reads this portfolio and resume. Paste the job description, then ask for a match, the evidence, the gaps, and interview questions.',
  hint: 'If a chat opens without the prompt, copy it and paste it yourself.',
  jumpCta: "Ask AI if I'm a fit",
  chatgptCta: 'Ask ChatGPT',
  claudeCta: 'Ask Claude',
  copyCta: 'Copy prompt',
  copied: 'Prompt copied',
  copyFailed: 'Copy failed. Open the prompt below and copy it yourself.',
  promptSummary: 'Read the prompt first',
  promptAriaLabel: 'Prompt for ChatGPT or Claude',
};
