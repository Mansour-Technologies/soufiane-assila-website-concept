# Soufiane Assila — website concept (physique-chimie)

> **Unofficial demonstration.** This repository contains an unsolicited website concept proposed by
> [Mansour Technologies](https://mansourtechnologies.com/) for Prof Soufiane Assila, teacher of physics and chemistry.
> It is **not** the teacher's official website and does not imply any commission, partnership or endorsement.

Live preview: https://mansour-technologies.github.io/soufiane-assila-website-concept/

## Overview

A calm, precise "scientific academy" concept: ivory paper, midnight ink, electric-blue annotations, editorial serif
typography and scientifically correct figures. Pages:

- **Accueil** — hero, student difficulties, level index, lab teaser, video library, student space teaser
- **À propos** — publicly verifiable facts only, portrait placeholder
- **Cours** — catalogue with level / subject / theme filters, accent-insensitive search, URL deep links; 20 course detail pages
- **Ressources** — revision sheets with accessible preview dialog, index of official YouTube lessons
- **Laboratoire** — interactive RC circuit simulator (charge / discharge, τ = RC, tangent at origin, live readouts)
- **Espace élève — démonstration** — local-only dashboard: progress, enrolled chapters, illustrative schedule, quizzes with feedback, history, goals, reset
- **Contact** — official public channels + demo form that sends nothing

## Stack

Astro (static output) · TypeScript · CSS custom properties · vanilla TS islands · Canvas + SVG ·
self-hosted fonts via Fontsource · Playwright tests · GitHub Pages via Actions.

## Development

```bash
npm ci
npm run dev        # local dev server
npm run build      # static build into dist/
npm test           # Playwright e2e against dist/ (served by tools/serve.mjs, mirrors the Pages sub-path)
npm run test:live  # same suite against the production URL
node tools/og.mjs  # re-render public/og.png
node tools/shots.mjs <baseUrl> <outDir>   # visual QA screenshots
```

All internal URLs go through `src/lib/url.ts` so the `/soufiane-assila-website-concept/` base path is respected.
Central configuration lives in `src/data/` (identity, links, navigation, courses, resources, quizzes).

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml` (Node 22, `npm ci`, `npm run build`, upload `dist`, deploy to Pages).

## Content, assets and licensing

- No photo, video file, thumbnail, logo or document belonging to the teacher is included or hot-linked.
- Videos are referenced by ID and embedded only on click through `youtube-nocookie.com`.
- All illustrations (wave figure, RC curves, circuit diagram, portrait placeholder, favicon, OG image) are original SVG/Canvas work.
- Course summaries, methods, common errors, revision sheets and quizzes are **original sample content** written for this
  demonstration and labelled as such; they must be validated or replaced by the teacher.
- Fonts: Newsreader, Instrument Sans, JetBrains Mono, Noto Naskh Arabic — SIL Open Font License, via Fontsource.
- `noindex, nofollow` on every page and `robots.txt` disallow.

## Known limitations

- No backend: the student space stores fictitious data in `localStorage` only; no accounts, payments or registrations.
- Illustrative schedule and progress are demo data.
- Portrait slot awaits an approved official photo.

## Rights

All rights reserved — Mansour Technologies. No open-source licence is granted.
Teacher name and public channel links belong to their owner and are used only to illustrate the proposal.
