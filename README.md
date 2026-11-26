# Prof Soufiane Assila — website concept (physique-chimie)

> **Unofficial demonstration.** This repository contains an unsolicited showcase website concept ("site vitrine")
> proposed by [Mansour Technologies](https://mansourtechnologies.com/) for Prof Soufiane Assila, teacher of physics
> and chemistry. It is **not** the teacher's official website and does not imply any commission, partnership or endorsement.

Live preview: https://mansour-technologies.github.io/soufiane-assila-website-concept/

## Overview

A single long page built around **his own identity** as it appears on his channels:

- **Studio** sections in the night-blue, gold and red of his YouTube thumbnails, with his "Prof Soufiane" script signature.
- **Tableau** sections that borrow his whiteboard: red titles underlined in marker, blue headings, hand-drawn red
  column dividers, magnets.
- **His face** is the centre of the hero, through an official YouTube poster: the raised-finger portrait of his
  *Mouvement des planètes & satellites* lesson. The poster is the play button of that same video.
- **His words**, quoted and attributed: *Cours · Astuces · Motivation*, *Comprendre · Appliquer · Réussir*,
  « الفيزياء والكيمياء غادي تولّي ساهلة بإذن الله », « من الصفر حتى الاحتراف », his motto « و قل ربي زدني علما »
  and his sign-off « بالتوفيق لجميع تلاميذ البكالوريا ».

Sections (anchor navigation): Hero · Le prof · La méthode · Niveaux · Cours en vidéo · Étudier avec lui · Contact.
The site has no app features, no forms, no accounts and no `localStorage`.

## Official YouTube posters (policy)

No permission has been granted for his photos, so **nothing is rehosted**. Every image of him is YouTube's own image,
hotlinked from `i.ytimg.com`, and is always the **play control of that same official video**:

- a `<button>` labelled "Lire la vidéo officielle : <title>";
- a visible credit "Image : vidéo officielle YouTube — Soufiane Assila";
- on click it is replaced by a `youtube-nocookie.com` iframe (nothing from YouTube's player loads before);
- if the image fails, or YouTube returns its 120 px placeholder, a typographic "Prof Soufiane" panel takes over and
  still plays the video.

### Assets to replace on approval

| Placement | Current (official poster) | Recommended replacement |
|---|---|---|
| Hero portrait | `hdUMBVEEjJE` maxresdefault (Planètes & satellites) | HD original of his YouTube avatar photo (black shirt, raised finger, purple studio), or the source portrait of this thumbnail |
| "Le prof" portrait | `-tyoYiluj7g` maxresdefault (Électrolyse) | HD portrait from the same shoot, without thumbnail graphics |
| "La méthode" — at the board | `QfYfxzbBong` hq3 (≈ 1:40:00, green chalkboard) | HD photo or frame at the green chalkboard, without lower-third |
| Video cards | Thumbnails of WOwrtPe9kaI, XE6q5SRauRc, z8YgOKMec3Q, kGuM9v01myM, C5E5nv6cJrA | Keep (official thumbnails) or his choice of lessons |
| Signature | "Prof Soufiane" set in Kaushan Script | His own "Prof Soufiane" logo as SVG |
| WhatsApp | `links.whatsapp = null` (button hidden) | His number, on approval |

## WhatsApp

The WhatsApp number is to be inserted on the teacher's approval. Set `links.whatsapp` in `src/data/site.ts`
(digits, international format). While the value is `null`, the WhatsApp button is not rendered and the Instagram DM
button stays primary. No phone number is hard-coded anywhere.

## Stack

Astro (static output) · TypeScript · CSS custom properties · a few lines of vanilla TS (menu drawer, scroll-spy,
reveal on scroll, poster click-to-play) · self-hosted fonts via Fontsource · Playwright tests · GitHub Pages via Actions.

## Development

```bash
npm ci
npm run dev        # local dev server
npm run build      # static build into dist/
npm test           # Playwright e2e against dist/ (served by tools/serve.mjs, mirrors the Pages sub-path and 404)
npm run test:live  # same suite against the production URL
node tools/og.mjs  # re-render public/og.png (typographic, no photo)
node tools/shots.mjs <baseUrl> <outDir>   # visual QA screenshots
```

All internal URLs go through `src/lib/url.ts`, so the `/soufiane-assila-website-concept/` base path is respected.
Identity, verified links, his quoted words, levels, posters and curated videos live in `src/data/site.ts`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: Node 22, `npm ci`, `npm run build`, upload `dist`, deploy to Pages.

## Content and licensing

- No photo, thumbnail, logo or document belonging to the teacher is stored in this repository.
- Quotes are verbatim from his public YouTube titles/descriptions or Instagram bio, each with its source.
  Other copy is written for the concept and must be validated with him. No credentials, years of experience,
  figures, testimonials or prices are stated.
- Fonts (SIL Open Font License, via Fontsource): Bricolage Grotesque, Kaushan Script, Kalam, Cairo.
- Every page has `noindex, nofollow`, and `robots.txt` disallows crawling.

## Known limitations

- The portraits are YouTube thumbnails (1280×720), so they are slightly soft on high-density phones until HD photos are supplied.
- Biography details, the offer description and the WhatsApp number await the teacher.
- Chapter lists reflect his published video titles as of 26 November 2026.

## Rights

All rights reserved — Mansour Technologies. No open-source licence is granted.
The teacher's name, images shown via YouTube and public channel links belong to their owner and are used only to illustrate the proposal.
