# Soufiane Assila — website concept (physique-chimie)

> **Unofficial demonstration.** This repository contains an unsolicited showcase website concept ("site vitrine")
> proposed by [Mansour Technologies](https://mansourtechnologies.com/) for Prof Soufiane Assila, teacher of physics
> and chemistry. It is **not** the teacher's official website and does not imply any commission, partnership or endorsement.

Live preview: https://mansour-technologies.github.io/soufiane-assila-website-concept/

## Overview

A single, long, art-directed page in a calm "scientific academy" style: ivory grid paper, midnight ink,
electric-blue annotations, editorial serif typography and scientifically correct figures.

Sections (anchor navigation):

1. **Hero** — name (Latin and Arabic), subject, levels, headline, Instagram DM and video CTAs, and the animated *Fig. 1*
   (a progressive wave travels two wavelengths while point M oscillates in phase, then stops; disabled with reduced motion)
2. **Le professeur** — art-directed portrait slot ("Photo officielle — à fournir / sur validation") and verified facts only
3. **Approche** — what his published lessons offer, with *Fig. 2* (RC charge curve, τ at 63 %)
4. **Niveaux & formats** — 2BAC / 1BAC / 3AC chapters as they appear in his lesson titles; formats
5. **Vidéos** — four curated official videos behind a click-to-load `youtube-nocookie` facade
6. **Comment étudier avec moi** — four steps based on how registrations actually happen (private message)
7. **Contact** — large buttons: Instagram DM (primary), Instagram profile, YouTube, and WhatsApp when configured

The site has no app features, no forms, no accounts and no `localStorage`.

## WhatsApp

The WhatsApp number is to be inserted on the teacher's approval. Set `links.whatsapp` in `src/data/site.ts`
(digits, international format). While the value is `null`, the WhatsApp button is not rendered and the Instagram DM
button stays primary. No phone number is hard-coded anywhere.

## Stack

Astro (static output) · TypeScript · CSS custom properties · a few lines of vanilla TS (menu drawer, scroll-spy,
reveal on scroll, video facade) · self-hosted fonts via Fontsource · Playwright tests · GitHub Pages via Actions.

## Development

```bash
npm ci
npm run dev        # local dev server
npm run build      # static build into dist/
npm test           # Playwright e2e against dist/ (served by tools/serve.mjs, mirrors the Pages sub-path and 404)
npm run test:live  # same suite against the production URL
node tools/og.mjs  # re-render public/og.png
node tools/shots.mjs <baseUrl> <outDir>   # visual QA screenshots
```

All internal URLs go through `src/lib/url.ts`, so the `/soufiane-assila-website-concept/` base path is respected.
Identity, verified links, navigation, levels and curated videos are configured in `src/data/site.ts`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: Node 22, `npm ci`, `npm run build`, upload `dist`, deploy to Pages.

## Content, assets and licensing

- No photo, thumbnail, logo or document belonging to the teacher is included or hot-linked. The portrait is a placeholder.
- Official videos are referenced by ID and embedded only on click via `youtube-nocookie.com`.
- The illustrations (wave figure, RC curve, portrait plate, favicon, OG image) are original SVG work.
- Editorial copy is written from public information on his official channels and must be validated with the teacher.
  No credentials, years of experience, figures, testimonials or prices are stated.
- Fonts: Newsreader, Instrument Sans, JetBrains Mono, Noto Naskh Arabic, under the SIL Open Font License, via Fontsource.
- Every page has `noindex, nofollow`, and `robots.txt` disallows crawling.

## Known limitations

- The portrait, the WhatsApp number and the biography details await the teacher's approval.
- The chapter lists reflect his published video titles as of 26 November 2026.

## Rights

All rights reserved — Mansour Technologies. No open-source licence is granted.
The teacher's name and public channel links belong to their owner and are used only to illustrate the proposal.
