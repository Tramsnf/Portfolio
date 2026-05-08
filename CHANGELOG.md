# Changelog

All notable changes to **smartidima.com** are tracked here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] — 2026-05-07

Initial public release.

### Added

#### Foundation
- Next.js 16.2.6 (App Router, Turbopack), React 19.2, TypeScript 5.7, Tailwind 4 (CSS-first via `@tailwindcss/postcss`), Framer Motion 12, ESLint flat config.
- Hardened security headers in `next.config.ts`: HSTS preload, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying camera, microphone, and geolocation.
- Local git identity scoped to this repo (Smart Idima / smartabayomi@gmail.com).
- `.env.example` documenting public site URL, GitHub username, optional API token, and Google Search Console verification.

#### Design system
- High-Voltage Editorial palette: charcoal `#0a0c10`, parchment `#f5f2ea`, electric indigo `#5b6cff`, signal amber `#ffb627`. Light variant under `prefers-color-scheme: light`.
- Typography: Instrument Serif (italic display), Geist Sans (body), Geist Mono (metadata).
- Motion: single expo-out easing curve `[0.22, 1, 0.36, 1]`, viewport-triggered reveal, scroll-progress bar, soft cursor glow that respects `prefers-reduced-motion` and touch.
- Accessibility: skip-to-content link, focus-visible ring, `aria-current` on the active nav link, semantic landmarks.

#### Content
- Typed content layer in `src/content/` for profile, experience, projects, research papers, skills, certifications, memberships, and education.
- Eight projects featuring RPRS, the LLM work order classification engine, the BGE call center forecaster, JARM, GIS analytics, the OCR + CNN automation, the AMI transformer framework, plus public open-source work (Receipts, NexusTyper-Pro, claurst).
- Five published research papers and reviewer roles for ICLR 2025 XAI4Science and CMU LTI Student Research Symposium 2025.

#### Pages
- Single-page home with seven sections: Hero, About, Experience, Projects, Research, Skills, Contact.
- Dynamically generated project detail pages at `/projects/[slug]` with their own metadata, OG, and canonical URLs.
- 404 page styled to the design system.

#### SEO
- `sitemap.xml` generated from typed content + section anchors.
- `robots.txt` allowing everything except `/api/`.
- Person + WebSite JSON-LD inlined in `<head>`.
- Dynamic 1200×630 OpenGraph image rendered through `next/og`.
- 64×64 favicon and 180×180 apple-touch-icon as edge-rendered monograms.
- Optional `GOOGLE_SITE_VERIFICATION` env wires the verification meta tag.

#### Tooling
- `scripts/fetch-github.ts` — build-time Octokit fetcher writing typed JSON for the projects grid.
- `npm run type-check`, `npm run lint`, `npm run build` all green.
- Production build prerenders 18 routes including 10 project pages, OG, icons, sitemap, and robots.

### Documentation
- `README.md` — setup, scripts, layout, content model, design system, SEO, deploy.
- `DESIGN_SYSTEM.md` — full design language spec.
- `DEPLOYMENT.md` — Vercel + DNS + Search Console walkthrough for `smartidima.com`.
- `AI_PROMPTS.md` — copy-paste prompts for hero portrait, hero plate, project mockups, and a fallback OG card.
