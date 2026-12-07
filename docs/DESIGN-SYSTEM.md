# Design System — Valorem Systems

Status: preliminary identity, proposed by the development team. **Not an approved brand.** The owner must approve the logo, palette and typography before launch.

Governing skill: `frontend-design` (Anthropic). Engineering constraints: `karpathy-guidelines`.

---

## 1. Art direction brief

### Creative concept — “The Resolution Line”

The brief asks for _Intelligent Corporate Futurism_ and the idea _From Complexity to Clarity_. We express it as a single, recognisable device: **a line that starts tangled and ends straight**.

- On the left, information is scattered (business reality as found).
- It is sorted (analysis), snapped to a grid (architecture), assembled into modules (engineering) and leaves as one clean line into a single node (value).
- The diagram reads correctly **even when static**: space, not time, carries the story (left = complexity, right = clarity). Motion only replays what the picture already says.

The same left-to-right semantics appear in the logo: the V’s left arm is three strands (complexity), the right arm a single solid stroke (clarity).

### Visual personality

Precise, calm, quietly confident. An engineering blueprint issued by a strategy firm: architectural grid, registration marks, generous margins, very few colours. No stock photography, no glow, no glass.

### Brand differentiators

1. **Colour encodes state, not decoration.** Slate = unresolved complexity. Blue = analysis and engineering in progress. Cyan = clarity / delivered value. Cyan is never used decoratively.
2. **Expanded type as architecture.** Headlines use Archivo at its expanded width axis — wide, stable, engineered.
3. **Editorial serif for business thinking.** Long-form reasoning (lead paragraphs, articles, quotes) is set in Source Serif 4. Business voice = serif; engineering voice = grotesque.
4. **Blueprint details.** Corner registration marks on framed modules instead of rounded cards and shadows. Faint column guides in key sections.

### Homepage visual narrative

| #   | Section                     | Role in the story                                                                            |
| --- | --------------------------- | -------------------------------------------------------------------------------------------- |
| 1   | Navigation                  | Calm, sticky, utilitarian                                                                    |
| 2   | Hero                        | The thesis + the full Resolution Line (the one orchestrated motion moment)                   |
| 3   | Beyond Software Development | Three strands (business, strategy, engineering) converge into one — the V                    |
| 4   | Capabilities                | An architecture diagram: Consulting is the foundation module feeding five engineered modules |
| 5   | Methodology                 | The line passes six stations; drawn as the visitor scrolls (where supported)                 |
| 6   | Business Solutions          | Original interface mockups, explicitly labelled conceptual                                   |
| 7   | Differentiators             | Typographic statement + list; no icons                                                       |
| 8   | Technology philosophy       | Selection criteria as a typographic matrix                                                   |
| 9   | Insights                    | Editorial list of articles                                                                   |
| 10  | Final CTA                   | The line ends at the value node                                                              |
| 11  | Footer                      | Index of the site                                                                            |

---

## 2. Tokens

All tokens live in `src/styles/global.css` (`:root` / `[data-theme]` custom properties, exposed to Tailwind through `@theme inline`).

### Colour — dark (default identity)

| Token             | Hex       | Role                                    | Notes                                                                       |
| ----------------- | --------- | --------------------------------------- | --------------------------------------------------------------------------- |
| `--c-midnight`    | `#080B12` | Deepest background (footer, hero depth) | Brief value                                                                 |
| `--c-bg`          | `#0B1220` | Page background                         | Brief “Deep Navy”; navy, not black                                          |
| `--c-surface`     | `#111827` | Raised panels                           | Brief “Graphite”                                                            |
| `--c-text`        | `#F8FAFC` | Headings                                | 17.89:1 on bg                                                               |
| `--c-text-body`   | `#D6DEE9` | Body text                               | 13.81:1                                                                     |
| `--c-text-muted`  | `#94A3B8` | Secondary text                          | Brief “Slate”, 7.30:1                                                       |
| `--c-signal`      | `#2D5BD9` | Buttons, analysis/engineering state     | Brief blue `#2563EB` desaturated (OKLCH C 0.215 → 0.200); white text 5.82:1 |
| `--c-signal-text` | `#7FA0F2` | Blue used as text/lines on dark         | 7.32:1                                                                      |
| `--c-clarity`     | `#67C7D8` | Value / clarity state only              | Brief cyan `#22D3EE` desaturated (C 0.134 → 0.094); 9.57:1                  |

### Colour — light

| Token             | Hex       | Notes                               |
| ----------------- | --------- | ----------------------------------- |
| `--c-bg`          | `#F5F7FA` | Cool paper (deliberately not cream) |
| `--c-surface`     | `#FFFFFF` |                                     |
| `--c-text`        | `#0B1220` | 17.45:1                             |
| `--c-text-muted`  | `#475569` | 7.06:1 (`#64748B` rejected: 4.43:1) |
| `--c-signal-text` | `#2348C4` | 7.00:1                              |
| `--c-clarity`     | `#0E7286` | 5.19:1                              |

Contrast values were computed with the WCAG 2.x relative-luminance formula (script in the QA notes). Form-control borders are checked separately against the 3:1 non-text requirement.

### Typography

| Family                                                | Licence     | Role                                      |
| ----------------------------------------------------- | ----------- | ----------------------------------------- |
| **Archivo** (variable: `wght` 100–900, `wdth` 62–125) | SIL OFL 1.1 | Display, headings, UI, navigation, labels |
| **Source Serif 4** (variable: `opsz`, `wght`)         | SIL OFL 1.1 | Lead paragraphs, article body, quotations |

Self-hosted WOFF2 via Fontsource packages, bundled by Vite (no third-party font requests). Only the `latin` subset is downloaded for EN/ES/PT text (unicode-range).

Why not Inter / Geist / Space Grotesk: they are the defaults of the reference brands and of generated sites. Archivo’s width axis lets the headline itself become the architectural element.

Scale (fluid with `clamp()`; body 1.0625 rem ≈ 17 px):

| Step    | Use                  | Size                                                                 |
| ------- | -------------------- | -------------------------------------------------------------------- |
| display | Hero headline        | `clamp(2.5rem, 1.2rem + 5.2vw, 5.75rem)`, `wdth` 112–125, weight 560 |
| h1      | Page titles          | `clamp(2.25rem, 1.4rem + 3.4vw, 4.25rem)`                            |
| h2      | Section titles       | `clamp(1.75rem, 1.2rem + 2.2vw, 3rem)`                               |
| h3      | Sub-sections         | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)`                             |
| lead    | Serif lead paragraph | `clamp(1.1875rem, 1.05rem + 0.5vw, 1.4375rem)`, line-height 1.5      |
| body    | Text                 | 1.0625rem, line-height 1.6 (serif 1.7)                               |
| small   | Meta, labels         | 0.875rem                                                             |

Measure: body text ≤ 68ch; serif leads ≤ 60ch.

### Layout

- 12-column grid, max content width 1320 px, outer margin `clamp(1.25rem, 4vw, 3rem)`.
- Left-aligned editorial composition. Headline blocks occupy columns 1–8; supporting text is offset, not centred.
- Section rhythm: `clamp(5rem, 10vw, 9rem)` vertical spacing.
- Radius: 2 px for controls, 0 for framed modules. No drop shadows.

```
HERO (desktop)
| . | . | . | . | . | . | . | . | . | . | . | . |   faint column guides
STRATEGIC CONSULTING & SOFTWARE ENGINEERING
Business First.
Technology With Purpose.                 (Archivo expanded)
We understand your business before…       (serif lead, cols 1–6)
[Discuss Your Project]  Explore Our Capabilities
┌───────────────────────────────────────────────────────────────┐
│ ·  ·· ·  ╲╱ ·   ··⋯·  ┌─┬─┐  ┌──┐┌──┐                         │
│  · ╱╲ · ·  ·  ⋯ ··⋯  ├─┼─┤──┤  ├┤  ├──────────────●  value   │
│ ·· ·  ·  ·   ··⋯·    └─┴─┘  └──┘└──┘                         │
└───────────────────────────────────────────────────────────────┘
 Business      Analysis     Architecture   Engineering    Value     (axis)

CAPABILITIES (desktop)
┌ Business & Technology Consulting ─────────────────────────────┐  foundation module
└───────┬──────────────┬──────────┬───────────┬─────────────┬───┘
┌ Custom Software ─────┴──┐ ┌ Automation ─────┴──────┐            connectors
└─────────────────────────┘ └────────────────────────┘
┌ AI ──────────┐ ┌ Data & BI ──────┐ ┌ Integration ───┐
```

Mobile: the Resolution Line is generated in a vertical orientation (top = complexity, bottom = value) from the same geometry function; modules stack in reading order with a single vertical spine.

### Motion

| Token             | Value                            | Use                                  |
| ----------------- | -------------------------------- | ------------------------------------ |
| `--dur-micro`     | 160 ms                           | Hover, focus, toggles                |
| `--dur-ui`        | 280 ms                           | Menus, panels                        |
| `--dur-reveal`    | 560 ms                           | Diagram reveals                      |
| `--dur-narrative` | 1100 ms                          | One hero stage (max 1.2 s per stage) |
| `--ease-settle`   | `cubic-bezier(0.2, 0.7, 0.1, 1)` | All entrances                        |
| `--ease-ui`       | `cubic-bezier(0.4, 0, 0.2, 1)`   | UI state changes                     |

Principles:

1. **One orchestrated moment**: the hero sequence on load (five stages, each ≤ 1.1 s). No fade-up on every section.
2. **Motion answers action**: menus, toggles, form feedback.
3. **Scroll-linked drawing** only for the methodology line, as progressive enhancement (`animation-timeline: view()`), never scroll-jacking.
4. Animate `transform`, `opacity` and `stroke-dashoffset` only.
5. `prefers-reduced-motion: reduce` → final states rendered immediately; no autoplay.
6. Content never depends on JavaScript or motion: without JS, the diagram renders in its resolved state.

---

## 3. Review against generic defaults (frontend-design second pass)

| Generic default                                 | Risk here                               | Decision                                                                                                        |
| ----------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Near-black + single bright accent               | Brief palette is dark + blue + cyan     | Kept the brief (it wins), but base is navy, accents desaturated, and colour is semantic (state), not decorative |
| Uppercase eyebrow above every heading           | Brief specifies one eyebrow in the hero | Used **only** in the hero; no other eyebrows                                                                    |
| Identical rounded SaaS cards with shadows       | Six services, six solutions             | Architecture-diagram layout with different spans, framed modules, no shadows                                    |
| Monospace data labels                           | Diagram annotations                     | Archivo at reduced width instead                                                                                |
| `→` appended to links, `A · B · C` meta strings | Links, article meta                     | Plain verbs on links; meta as separate labelled items                                                           |
| Fade-and-slide-up per section                   | Motion brief                            | Single hero sequence + one scroll-linked line                                                                   |
| Numbered markers                                | —                                       | Used only for the methodology, which is a real sequence                                                         |
| Accenting one word of a headline                | Slogan                                  | Both slogan lines share one treatment                                                                           |

## 4. Logo (preliminary)

- **Mark:** a geometric V. The left arm is three separate segments in sequence (stages of understanding); the right arm is one solid stroke (clarity). They meet at the vertex. The geometry is in `src/components/ui/logo-geometry.ts` (40×40 view box) and is shared by the site and the asset generator.
- **Colours:** on the site, the segments use `--c-signal-text` and the solid arm uses the text colour, so the mark follows the theme. Static files use `#2348c4` / `#0b1220` for light backgrounds and `#7fa0f2` / `#f8fafc` for dark ones.
- **Wordmark:** "Valorem Systems" set in Archivo (expanded width, uppercase, tracked) as live text in `src/components/ui/Logo.astro`. It is not outlined to paths, so it stays selectable and readable by assistive technology.
- **Favicon and app icons:** the full mark, scaled to 75%, on a dark tile (`#0b1220`). The tile has rounded corners for `favicon.svg` and `favicon.ico` (16/32/48 px), and square corners for `apple-touch-icon.png` (180 px), because iOS applies its own mask. At 16 px the gaps between the segments become faint, but the blue-and-white V stays recognisable (checked on a rendered sheet, 06/12/2026). Check this again if the mark changes.
- **Files:**
  - `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`;
  - `public/brand/valorem-systems-mark.svg` (light backgrounds);
  - `public/brand/valorem-systems-mark-reversed.svg` (dark backgrounds);
  - `public/brand/valorem-systems-mark-512.png` (the logo in the `Organization` JSON-LD);
  - `public/og/og-{en,es,pt}.png` (social previews).

  All are generated by `npm run assets:brand`.

- **Avoided:** brains, circuits, gears, robots.

To replace the logo: see `docs/CONTENT-GUIDE.md` §7, "Replacing the logo and brand assets".
