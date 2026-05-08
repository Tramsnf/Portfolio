# AI Generation Prompts — Visual assets for smartidima.com

Detailed, copy-paste prompts for the AI tooling of your choice. Each prompt specifies subject, framing, lighting, palette, and ratio so the output matches the High-Voltage Editorial design system without manual color grading.

The site already ships a programmatic OG image and favicon (rendered at the edge by `next/og`), so you do **not** need to generate either of those. The prompts below are for the optional richer assets — a hero portrait, project mockup illustrations, and a fallback social card if you want a photographic OG.

---

## 1. Hero portrait

A single hero portrait of you that can sit on the home page in a future iteration (small avatar in the nav, larger version in the About column on wider breakpoints).

**Recommended tools:** Midjourney v7, FLUX 1.1 Pro Ultra, Ideogram v3 (good at cinematic lighting).

**Prompt:**

> Editorial-style cinematic portrait of a Black male software engineer in his early thirties, calm focused expression, looking just past the camera. Wearing a charcoal turtleneck or matte-black technical jacket. Three-point lighting with a cool electric-indigo rim light from the left and a warm amber fill from the lower right, against a deep charcoal background fading to near-black at the edges. Shallow depth of field, 50mm equivalent, soft skin texture preserved, no retouching gloss. Subtle film grain. Color palette: charcoal `#0a0c10`, electric indigo `#5b6cff` rim, signal amber `#ffb627` fill, parchment skin highlights. Magazine-cover composition. 4:5 aspect ratio.

**Output specs:** 4:5 portrait, deliver at minimum 1600x2000px. Save as `public/profile.jpg` (sRGB, mozjpeg quality 82).

If using a real photo of yourself instead: shoot against a charcoal seamless paper backdrop, single warm key light at 45° camera left, fill with a cool gel from camera right, exposure metered for highlights on the cheekbone. Edit in Lightroom: drop highlights to -20, lift shadows +15, slight teal in shadows / amber in highlights split-toning to match the palette.

---

## 2. Hero background plate (optional)

A subtle backdrop for the hero section if the existing CSS grid + brand-colored gradient feels too quiet on its own.

**Prompt:**

> Abstract minimalist render of an electrical substation control room, deeply blurred, captured at long exposure during night shift. Distant amber relay indicator lights as bokeh, a single sharp horizontal line of cool electric-indigo fluorescent light across the frame, otherwise near-black. No people, no text, no logos. Wide cinemascope crop, 21:9 aspect ratio. Heavy negative space at the top half. Color palette: `#0a0c10` background, `#5b6cff` indigo strip, `#ffb627` amber bokeh, parchment-warm `#f5f2ea` highlights pulled to 8% opacity. Filmic, restrained, editorial-grade.

**Output specs:** 2560x1080, save to `public/hero-plate.webp` (quality 80). Apply CSS `mix-blend-mode: lighten` and 50% opacity in the hero so it never overpowers the type.

---

## 3. Project cover illustrations

Optional flat illustrations for the four featured project cards (RPRS, LLM Work Order Engine, BGE Forecaster, JARM). Use only if you want richer cards in a future iteration — the current card design works without them.

### RPRS — Relay Performance Reporting System

> Flat editorial illustration of a stylized control panel: rows of glowing relay indicator lights, a partially visible substation single-line diagram in the background, and a translucent dashboard card overlay with sparkline charts. Color palette: charcoal background `#0a0c10`, indigo accents `#5b6cff` for diagram lines, amber `#ffb627` for the active relay indicators, parchment `#f5f2ea` for chart strokes. No text, no logos. Geometric, vector-clean, very subtle film grain. 16:9.

### LLM Work Order Classification Engine

> Flat editorial illustration of a free-text document on the left flowing through a layered neural-net silhouette into three stacked tags on the right (Equipment Type, Failure Mode, Root Cause). Subtle confidence-score bars next to each tag. Color palette: charcoal `#0a0c10` background, indigo `#5b6cff` document strokes, amber `#ffb627` for the highlighted classification bar, parchment `#f5f2ea` text strokes. No real text characters — use simulated line shapes. Vector, geometric, restrained. 16:9.

### BGE Call Center Forecasting

> Flat editorial illustration of three overlapping forecast lines (Prophet smooth curve, XGBoost stepped, Random Forest dotted) converging on a four-day horizon, with a faint historical-data band fading into the background. Annotated 95% interval. Color palette: charcoal `#0a0c10` background, indigo `#5b6cff` and amber `#ffb627` for the two foreground lines, parchment `#f5f2ea` for the dotted line. No text, no logos. Vector geometric. 16:9.

### JARM — Jurisdictional Analysis & Risk Mitigation

> Flat editorial illustration of a stylized US Midwest service-territory boundary map with overlaid risk hotspots, a few discreet pin markers, and a thin grid overlay. Color palette: charcoal `#0a0c10` base, indigo `#5b6cff` boundaries, amber `#ffb627` hotspot fills, parchment `#f5f2ea` grid lines. No real city names, no real boundaries — keep it abstract enough to read as "any utility territory". 16:9.

**Output specs for all four:** 1600x900 PNG with transparent background, save to `public/projects/{slug}.png`. The card already uses a dark surface so transparent works.

---

## 4. Photographic OG card (optional fallback)

The site already ships a dynamic OG image, but if you want a photographic option for places that strip dynamic OGs:

> Editorial OG card, 1200x630. Charcoal background `#0a0c10` with subtle paper-grain. Centered: large italic serif wordmark "Smart Idima." (the period in amber `#ffb627`). Below: a horizontal rule and a single mono-uppercase line "Data Scientist · Full-Stack Engineer". Bottom-left: small green availability dot + "smartidima.com" in mono. Bottom-right: arrow + the URL repeated, indigo `#5b6cff`. No clipart, no icons, no people. Print-quality typography, sharp edges, very subtle 4% film grain. Strict 1200x630.

**Output specs:** PNG, save to `public/og-fallback.png`. Update `SITE.ogImage` in `src/lib/site.ts` to point to it.

---

## Style anchors (paste alongside any prompt for consistency)

```
Color palette anchors:
  background: #0a0c10
  surface:    #13161d
  text:       #f5f2ea
  brand:      #5b6cff (electric indigo)
  accent:     #ffb627 (signal amber)
  rule:       #262a33

Typography reference: Instrument Serif italic (display), Geist Sans (body), Geist Mono (data).
Tone: editorial, restrained, technical-but-warm. Think: Bloomberg Markets meets MIT Tech Review.
Avoid: flat startup illustration tropes, AI-glitch aesthetics, chrome or gradients, stock-photo pose.
```

---

## When you generate

1. Save outputs into `public/` using the file paths called out in each prompt.
2. Run `npx --no-install next build` — Next.js will optimize the images on first request.
3. Reference each in the relevant section component (`Hero`, `Projects`, etc.) using `next/image` with explicit `width` and `height`.
4. Compress before commit: `npx @squoosh/cli --webp '{"quality":80}' public/*.png`.
