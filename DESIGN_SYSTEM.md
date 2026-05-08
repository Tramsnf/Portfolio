# Design System — smartidima.com

The design language for **smartidima.com** is **High-Voltage Editorial**: a research-paper sensibility (serif display, generous whitespace, body-centric reading rhythm) layered onto an electrical-engineering palette (deep charcoal, electric indigo, signal amber). It signals seriousness about the work without going corporate.

## Principles

1. **Evidence over adjectives.** Every claim earns a number, a citation, a repo, or a paper. Copy reads like a brief — short, declarative, specific.
2. **Quiet contrast.** Backgrounds are deep but not pure black. Surfaces sit on subtle elevation. Typography earns hierarchy through size and weight, not decoration.
3. **One accent, used sparingly.** Amber is reserved for live state — links being hovered, active nav, current role indicator. If everything is highlighted, nothing is.
4. **Motion as punctuation.** Animation arrives at section boundaries and on first reveal. It does not loop, hover-bait, or fight the reader.
5. **Mobile-first, keyboard-always.** Every interactive element is reachable via tab and announced by screen readers. WCAG 2.1 AA on contrast and focus states.

## Color Tokens

All values defined as CSS custom properties in `src/app/globals.css` and surfaced as Tailwind utilities through `@theme inline`.

| Token              | Light    | Dark (default) | Use                                   |
| ------------------ | -------- | -------------- | ------------------------------------- |
| `--bg`             | `#F5F2EA` | `#0A0C10`      | Page background                       |
| `--surface`        | `#EAE6DC` | `#13161D`      | Cards, raised panels                  |
| `--surface-strong` | `#DDD7CA` | `#1B1F28`      | Modals, sticky overlays               |
| `--border`         | `#1B1F28` | `#262A33`      | Hairlines, dividers                   |
| `--fg`             | `#0A0C10` | `#F5F2EA`      | Primary text                          |
| `--fg-muted`       | `#3D424D` | `#A6ADBB`      | Secondary text                        |
| `--fg-subtle`      | `#6E737D` | `#6B7180`      | Captions, timestamps                  |
| `--brand`          | `#3145E6` | `#5B6CFF`      | Electric indigo — links, focus rings  |
| `--accent`         | `#C97900` | `#FFB627`      | Signal amber — active state, current  |
| `--success`        | `#1F7A4D` | `#3DD68C`      | Confirmed, shipped                    |
| `--danger`         | `#B31B1B` | `#FF5B5B`      | Errors, deletions                     |

The site ships dark by default (matches the "lab notebook at 11 PM" mental model) and respects `prefers-color-scheme` for the light variant.

## Typography

| Role     | Family                | Weights      | Size scale (rem)                |
| -------- | --------------------- | ------------ | ------------------------------- |
| Display  | **Instrument Serif**  | 400 (italic) | 4.5 / 3.5 / 2.75 / 2.25         |
| Sans     | **Geist Sans**        | 400 / 500 / 600 | 1.125 / 1 / 0.9375 / 0.875   |
| Mono     | **Geist Mono**        | 400 / 500    | 0.875 / 0.8125                  |

Display is reserved for the hero name, section openings, and pull-quotes. Italic is the default voice — it reads like a research paper, not a marketing site. Headings outside display use Sans 600. Body is Sans 400 at `1rem` with `1.65` leading. Mono surfaces metrics, timestamps, and code identifiers.

Fonts load via `next/font` with `display: 'swap'` and are self-hosted; no FOIT, no third-party CSS.

## Layout

- **Container**: `max-width: 76rem` (`1216px`), `clamp(1.25rem, 4vw, 2.5rem)` horizontal padding.
- **Section rhythm**: `clamp(5rem, 10vw, 8rem)` vertical padding between sections. Inside a section, `2.5rem` between blocks.
- **Grid**: 12-column on `>=1024px`, 6-column on `>=640px`, 4-column on mobile. Gutters track the container padding.
- **Z-stack**: `cursor (60) > nav (50) > scroll-progress (40) > overlay (30) > content (10)`.

## Motion

- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` for entrances ("expo-out" — fast in, gentle settle).
- **Duration**: 240ms for micro-interactions, 480ms for section reveals, never longer than 600ms.
- **Stagger**: 60ms between siblings on first reveal.
- **Reduced motion**: All non-essential animation collapses to instant transforms when `prefers-reduced-motion: reduce` is set.

## Components

The system is small on purpose — five primitives compose every screen.

- `Container` — width-constrained section wrapper.
- `Section` — labelled vertical region with eyebrow + heading.
- `Card` — surface with hairline border, hover lift.
- `Badge` — pill for tags, statuses, dates.
- `Button` — three variants: `primary` (filled brand), `ghost` (border only), `link` (underlined).

Anything more specific (timelines, project cards, paper rows) composes from these.

## Accessibility

- Minimum contrast 4.5:1 for body text, 3:1 for large display text.
- Focus visible on every interactive control with a 2px brand-colored ring offset 2px from the element.
- Skip-to-content link as the first focusable item.
- `aria-current` on the active nav link, `aria-label` on icon-only buttons, semantic landmarks (`header`, `main`, `footer`, `nav`).
- Resume PDF served with the HTML `<a>` tag set to `download` and `rel="noopener"`.

## Voice

Three sentences before a comma. One adjective per paragraph. Numbers wherever there are numbers. The reader is busy and skeptical. Earn each line.
