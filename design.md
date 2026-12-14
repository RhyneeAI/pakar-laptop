# Design System Specification (`design.md`)

> Derived from measured DOM and visual evidence of `https://gdgbogor.com/` via `antislop-pixel`, paired with `antislop-human` contrast checks.

## 1. Source, Direction & Dials
- **Mode:** Link capture (`antislop-pixel`)
- **Reference:** `https://gdgbogor.com/` (Neo-Brutalist / high-contrast editorial layout)
- **Viewport:** 1520x848 CSS px @ dsf 1.25 (full page 1520x7784 CSS px)
- **Dial:** `ENERGY 3 / RHYTHM 3 / MOTION 1`
  - **ENERGY 3:** Bold black borders, hard offset shadows, tilted highlight block in hero, high-contrast color bands.
  - **RHYTHM 3:** Each section shifts composition and background treatment (split hero on dot-grid, peach summary band, two-column worked-example flow, distinct hardware vs. software coverage layout, dark footer).
  - **MOTION 1:** Hover/focus transitions only (`transition-transform duration-200`, straightened tilt on hover), respecting `prefers-reduced-motion: reduce` and avoiding infinite looping animations (`R-39`).

## 2. CSS Tokens (`:root`)

```css
:root {
  /* Surfaces */
  --color-bg: #f8fafc;
  --color-surface-card: #ffffff;
  --color-surface-lime: #dcfd8b;
  --color-surface-purple: #bc84ee;
  --color-surface-orange: #ff823a;
  --color-surface-peach: #fdd5bd;
  --color-surface-dark: #0f172a;

  /* Ink */
  --color-text: #0f172a;
  --color-text-strong: #000000;
  --color-text-muted: #334155;
  --color-text-on-dark: #ffffff;
  --color-text-on-dark-muted: #94a3b8;
  --color-text-accent-dark: #dcfd8b;

  /* Borders & Accents */
  --color-border: #000000;
  --color-border-purple: #bc84ee;
  --color-border-subtle: #cbd5e1;
  --color-accent: #dcfd8b;

  /* Typography (from gdgbogor.com <head> + computed font_stacks) */
  --font-display: 'Sora', 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;

  /* Type scale (fluid clamp for mobile safety under R-03) */
  --text-h1: clamp(2.5rem, 6.2vw, 5.25rem);
  --text-h2: clamp(1.875rem, 4vw, 3rem);
  --text-h3: 1.5rem;
  --text-body: 1rem;
  --leading-body: 1.625;

  /* Radii (measured) */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-hero-frame: 40px;

  /* Hard Offset Shadows (measured, normalized without empty ring layers) */
  --shadow-sm: 4px 4px 0px #000000;
  --shadow-md: 6px 6px 0px #000000;
  --shadow-lg: 8px 8px 0px #000000;
  --shadow-purple: 12px 12px 0px #bc84ee;
  --shadow-lime: 6px 6px 0px #dcfd8b;
}
```

## 3. Verified Color Palette & Contrast Pairs (`R-25` / `R-29`)

Active palette stays within 3 brand colors (`#DCFD8B` lime, `#BC84EE` purple, `#FF823A` orange with `#FDD5BD` peach surface tint) plus neutrals (`#FFFFFF`, `#F8FAFC`, `#0F172A`, `#000000`). All pairs verified with `contrast-check.py`:

| Pair (Foreground on Background) | Contrast Ratio | WCAG AA Normal (4.5:1) |
|---|---|---|
| `#000000` on `#FFFFFF` | 21.00:1 | PASS |
| `#000000` on `#F8FAFC` | 20.07:1 | PASS |
| `#000000` on `#DCFD8B` | 18.47:1 | PASS |
| `#000000` on `#FDD5BD` | 15.43:1 | PASS |
| `#000000` on `#FF823A` | 8.51:1 | PASS |
| `#000000` on `#BC84EE` | 7.67:1 | PASS |
| `#0F172A` on `#FFFFFF` | 17.85:1 | PASS |
| `#334155` on `#F8FAFC` | 9.90:1 | PASS |
| `#DCFD8B` on `#0F172A` | 15.70:1 | PASS |
| `#94A3B8` on `#0F172A` | 6.96:1 | PASS |

## 4. Measured Component Patterns

1. **Sticky Neo-Brutalist Navbar:**
   - `bg-white/95` with `border-b-4 border-black shadow-[4px_4px_0px_#000000]`.
   - Brand emblem + active pill (`bg-[#DCFD8B] border-2 border-black shadow-[2px_2px_0px_#000000]`).
   - Mobile hamburger button includes visible `"Menu"` text (`antislop-layoutmobile`) and `min-h-[44px]` touch targets (`R-03`).
2. **Hero Section (Split Grid on Dot-Grid `#F8FAFC`):**
   - Left column: Stacked `font-display font-black uppercase tracking-tight` H1 with one tilted highlight span (`bg-[#DCFD8B] border-4 border-black shadow-[8px_8px_0px_#000000] rotate-2`), left-accented subtitle (`border-l-4 border-[#BC84EE] pl-4`), and neo-brutalist action buttons (`bg-[#BC84EE]` primary, `bg-white` secondary, `bg-[#DCFD8B]` tertiary, `border-4 border-black rounded-2xl shadow-[6px_6px_0px_#000000]`).
   - Right column: `#FDD5BD` framed diagnostic card (`border-4 border-black rounded-[2.5rem] shadow-[12px_12px_0px_#BC84EE]`) presenting an interactive laptop hardware/software map connected directly to the 7 diagnosis categories (`K01`–`K07`).
3. **Peach Summary Band (`#FDD5BD`):**
   - Full-width band separated by `border-b-4 border-black` and subtle grid lines (`linear-gradient` 24px).
   - 3 real data cards (`damages.length`, `symptoms.length`, `rules.length`) styled with `#DCFD8B`, `#BC84EE`, and `#FFFFFF` backgrounds, `border-4 border-black rounded-2xl shadow-[8px_8px_0px_#000000]`, slight alternating tilt (`-rotate-1`, `rotate-1`, `-rotate-1`) that straightens on hover.
4. **Section Headings:**
   - Bold display uppercase title with an offset tilted accent underline strip (`bg-[#FF823A]` or `bg-[#BC84EE]`, `border-2 border-black -rotate-1 shadow-[4px_4px_0px_#000000]`).
5. **Dark Footer (`bg-slate-900`):**
   - `border-t-8 border-[#BC84EE] text-white`, asymmetric two-column top area (project identity + disclaimer on left, working navigation links on right), separated by `border-t-4 border-slate-700` above the bottom bar (`font-mono text-[#DCFD8B]` project tag + copyright).
