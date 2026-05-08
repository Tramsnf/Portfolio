# smartidima.com

Personal portfolio for Smart Idima — data scientist and full-stack engineer at Exelon (ComEd).

Built on Next.js 16 (App Router), React 19, TypeScript, and Tailwind 4. Content is composed from the résumé, the GitHub graph, and the published research record. Ships with full SEO (sitemap, robots, JSON-LD Person + WebSite schemas, OpenGraph + Twitter cards, dynamically rendered OG image), strict-mode security headers, and prerendered project detail pages.

## Quick start

```bash
nvm use            # uses .nvmrc → Node 22
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command                | Purpose                                                                |
| ---------------------- | ---------------------------------------------------------------------- |
| `npm run dev`          | Local development with Turbopack hot reload                            |
| `npm run build`        | Production build (Turbopack)                                           |
| `npm start`            | Serve the production build                                             |
| `npm run lint`         | Next + TypeScript ESLint flat-config lint                              |
| `npm run type-check`   | `tsc --noEmit`                                                         |
| `npm run fetch:github` | Pull public GitHub repos for `Tramsnf` to `src/content/generated/`     |

## Layout

```
src/
├── app/                       # App Router routes
│   ├── layout.tsx              # Fonts, metadata, JSON-LD injection
│   ├── page.tsx                # Single-page home (Hero → Contact)
│   ├── projects/[slug]/        # Static-generated project detail pages
│   ├── not-found.tsx           # 404
│   ├── sitemap.ts              # Dynamic sitemap.xml
│   ├── robots.ts               # robots.txt
│   ├── opengraph-image.tsx     # 1200x630 dynamic OG (Satori)
│   ├── icon.tsx                # 64x64 favicon
│   ├── apple-icon.tsx          # 180x180 apple-touch-icon
│   └── globals.css             # Tailwind 4 + design tokens
├── components/
│   ├── effects/                # ScrollProgress, CursorGlow, Reveal
│   ├── layout/                 # Nav, Footer
│   ├── sections/               # Hero, About, Experience, Projects, Research, Skills, Contact
│   └── ui/                     # Container, Section, Card, Badge, Button, IconLink
├── content/                    # Typed content modules — single source of truth
└── lib/                        # site config, SEO helpers, utilities
scripts/
└── fetch-github.ts             # Build-time GitHub fetcher (Octokit)
```

## Content model

All site copy lives in `src/content/*.ts`. Update the file, restart dev, see the change. There is no headless CMS — the goal is editable-in-pull-request.

- `profile.ts` — name, role, tagline, intro, status line, four highlight metrics, résumé path.
- `experience.ts` — array of roles with start/end (ISO `YYYY-MM`), bullet list, optional stack.
- `projects.ts` — projects with slug (used as the URL), tagline, description, outcome bullets, stack, category, year, status, optional GitHub URL, optional `featured` flag.
- `research.ts` — papers (title, venue, year, role, topics, blurb) plus reviewer roles.
- `skills.ts` — domain groups, certifications, memberships, education.

## Design system

See [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) for the full spec. Highlights:

- **Palette:** charcoal background (`#0a0c10`), parchment text (`#f5f2ea`), electric indigo brand (`#5b6cff`), signal amber accent (`#ffb627`). Light variant ships under `prefers-color-scheme: light`.
- **Type:** Instrument Serif (italic) for display, Geist Sans for body, Geist Mono for metadata.
- **Motion:** single expo-out easing tuple `[0.22, 1, 0.36, 1]`. Everything respects `prefers-reduced-motion`.
- **A11y:** WCAG 2.1 AA, skip-to-content link, visible focus rings, semantic landmarks, `aria-current` on the active nav link.

## SEO

- **Indexing:** robots.txt allows everything except `/api/`; sitemap.xml is generated dynamically from the projects content + section anchors.
- **Structured data:** JSON-LD Person and WebSite schemas in `<head>` so search engines pick up role, employer, location, education, and the same-as graph (GitHub, LinkedIn, Scholar).
- **Social previews:** OpenGraph + Twitter cards point at a dynamic 1200x630 image generated through `next/og`.
- **Search Console:** set `GOOGLE_SITE_VERIFICATION` in `.env` to inject the verification meta tag.
- **Performance:** Turbopack production build, `display: swap` self-hosted fonts, avif + webp images, HSTS preload, no third-party scripts.

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full Vercel + custom domain walkthrough.

## License

Private. © Smart Idima.
