# Jay Padsala Portfolio — Design System (Webflow 2026 Dark Mode + Motion.dev)

This document defines the visual tokens, typography, component geometry, color grammar, and Motion.dev choreography for Jay Padsala's Astro portfolio (`C:\Users\Jay\Documents\Portfolio`).

---

## 1. Visual Direction & Surfaces

Built on an obsidian dark canvas with layered neutral surfaces, crisp 1px white-alpha hairlines (no heavy drop shadows), a single primary action blue, and a 5-color chromatic category accent system.

| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#080808` | Primary page canvas and main section background |
| `--bg-surface` | `#101012` | Elevated cards, Experience full-bleed band, footer CTA banners |
| `--bg-elevated` | `#141417` | Highlighted cards (featured Service card, Contact project brief card) |
| `--bg-control` | `#19191c` | Secondary buttons, chips, segmented tab tracks, icon buttons |
| `--bg-control-hover` | `#232328` | Hover state for controls and chips |
| `--border-subtle` | `rgba(255, 255, 255, 0.10)` | Default hairline borders, section rules, table/row dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Interactive card edges, secondary button outlines, featured card hover |

### Text Hierarchy

| Token | Value | Role |
|---|---|---|
| `--text-primary` | `#ffffff` | Headings, primary copy, active navigation items |
| `--text-secondary` | `#a1a1aa` | Lead copy, body descriptions, inactive navigation links |
| `--text-tertiary` | `#8e8e96` | Field labels, timestamps, eyebrows, legal copy |

---

## 2. Accent & Chromatic Category Grammar

### Primary Action Blue
- `--accent-blue`: `#146ef5` — Primary buttons (`.btn-primary`), scroll progress bar, `JP` brand mark, featured card accents.
- `--accent-blue-hover`: `#0f5cd1` — Hover state for primary buttons.
- Focus ring: `2px solid #3b89ff; outline-offset: 2px;` on `:focus-visible`.

### 5 Chromatic Category Accents
Used for service card top accent bars, shipped feature category blocks, status indicators, and checkmarks:

| Token | Value | Meaning / Category | Contrast Note |
|---|---|---|---|
| `--cat-purple` | `#7a3dff` | Payments & Monetisation / 0 → 1 Build | White text (`#ffffff`) on filled surface |
| `--cat-blue` | `#3b89ff` | Real-time, Data & AI / Full-Stack / Links & Focus | White text (`#ffffff`) on filled surface |
| `--cat-orange` | `#ff6b00` | Device & Hardware / Launch & Rescue | Dark ink (`#080808`) on solid fill or orange text on dark surface |
| `--cat-pink` | `#ed52cb` | UI, Media & Engagement | Dark ink (`#080808`) on solid fill or pink text on dark surface |
| `--cat-green` | `#00d722` | Security & Access / Retainer / Verified Checks & Crash-Free Stat | **Dark ink (`#080808`)** on filled `#00d722` surfaces for WCAG AA+ contrast |

---

## 3. Typography

- **Sans (`--font-sans`)**: `'WF Visual Sans', 'Inter Fallback', system-ui, -apple-system, sans-serif` (via `@webflow/design-fonts`, SIL OFL 1.1)
  - **Strict weight cap**: Maximum `font-weight: 600` across the entire site. Never use `700`, `800`, or `900`.
  - **Optical sizing**: `font-optical-sizing: auto` on `body` for readable Text proportions, and `font-variation-settings: 'opsz' 100` on `.display-lg`, `.headline-md`, and `.title` for Webflow's Display optical size.
  - Display & headlines rely on tight negative tracking (`-0.035em` to `-0.02em`) and clean line-heights (`1.04–1.12`) instead of ultra-heavy font weights.
- **Monospace (`--font-mono`)**: `'WF Visual Sans Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (via `@webflow/design-fonts`, SIL OFL 1.1)
  - Used for tracked uppercase section eyebrows (`letter-spacing: 0.12em`), dates/locations, timeline badges, stack metadata, release pipeline strings, numeric counters (`.tabular-nums`), and footer legal copy.

### Type Scale
- `.display-lg`: `clamp(44px, 6.4vw, 84px)`, `font-weight: 600`, `line-height: 1.04`, `letter-spacing: -0.035em`
- `.headline-md`: `clamp(32px, 4.2vw, 56px)`, `font-weight: 600`, `line-height: 1.08`, `letter-spacing: -0.03em`
- `.title`: `clamp(22px, 2.2vw, 28px)`, `font-weight: 600`, `line-height: 1.15`, `letter-spacing: -0.02em`
- `.eyebrow`: `var(--font-mono)`, `13px`, `font-weight: 600`, `text-transform: uppercase`, `letter-spacing: 0.12em`
- `.body-md`: `clamp(16px, 1.35vw, 19px)`, `line-height: 1.55`
- `.legal`: `var(--font-mono)`, `13px`, `line-height: 1.5`

---

## 4. Radii & Controls

Sharp, architectural precision replaces soft pill shapes:

| Token | Value | Usage |
|---|---|---|
| `--r-btn` | `4px` | Primary, secondary, and icon buttons |
| `--r-chip` | `4px` | Tags, stack chips, timeline pills, segmented tab controls |
| `--r-card` | `8px` | Cards, media frames, case study slides, callout panels |

### Button System
- `.btn-primary`: `#146ef5` background, `#ffffff` text, `4px` radius, hover `#0f5cd1`.
- `.btn-secondary`: `#19191c` background, `1px solid var(--border-strong)`, `#ffffff` text, `4px` radius, hover `#232328`.
- `.btn-text-arrow`: Inline underlined arrow CTA with smooth arrow nudge on hover.

---

## 5. Motion.dev Choreography (`src/scripts/motion.ts`)

Powered by `motion` (`animate`, `inView`, `scroll`, `stagger`, `spring`):

1. **Scroll Progress Bar**: `#146ef5` 2px fixed top rail driven by `scroll()` (`scaleX: [0, 1]`).
2. **Hero Entrance**: Staggered masked line reveal (`[data-hero-line]`) paired with a subtle spring entrance on the Release Spec card (`[data-hero-card]`).
3. **Interactive Audience Switcher**: Accessible `role="tablist"` with keyboard Arrow/Home/End navigation, spring-gliding active tab indicator (`x`, `width`), and crossfading audience panels.
4. **Radial Cursor Spotlight**: Desktop fine-pointer (`(pointer: fine)`) `requestAnimationFrame`-throttled `--mx`/`--my` coordinates illuminating `[data-spotlight]` card surfaces.
5. **Safe Viewport Reveals**: `html.motion-ready [data-reveal]:not(.is-revealed)` ensures SSR content is always visible if JavaScript fails or reduced motion is enabled; elements already in/above viewport reveal immediately on init.
6. **Tabular Counters**: `[data-count-up]` animates `15+`, `99.5%+`, and `3 weeks` once upon entering view, falling back cleanly to SSR text.
7. **Subtle 3D Tilt**: Clamped ±3° fine-pointer perspective tilt on `[data-tilt]` project cards.
8. **Reduced Motion**: Top-level `prefers-reduced-motion: reduce` check bypasses animations while preserving interactive tab switching and full SSR visibility.
