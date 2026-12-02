# DESIGN.md · Motionflix Visual System

> Inspired by [Impeccable](https://impeccable.style/) craft standards and adapted to Motionflix's dark studio identity.

## 1. Color Palette & Surfaces

| Token | Value | Role |
| --- | --- | --- |
| `--mf-bg` | `#0B0C10` | Primary canvas (deep obsidian) |
| `--mf-surface` | `#14161F` | Primary elevated surface (cards, panels) |
| `--mf-surface-hover` | `#1B1E2B` | Subtle interactive surface hover |
| `--mf-border` | `rgba(255, 255, 255, 0.09)` | Quiet 1px structural hairline |
| `--mf-border-strong` | `rgba(255, 255, 255, 0.16)` | Interactive control border |
| `--mf-text-primary` | `#F8FAFC` | Headings & primary reading copy |
| `--mf-text-secondary` | `#CBD5E1` | Supporting descriptions (~12.5:1 on dark) |
| `--mf-text-muted` | `#94A3B8` | Metadata, eyebrows, timestamps (~6.6:1 on surface) |

### Section Accents (Used with Restraint — 1 Accent per Section)
- **Catálogo / Marca:** `#E50914` (`--mf-accent-brand`, hover `#C20812`)
- **Radar IA:** `#818CF8` / `#6366F1` (`--mf-accent-radar`)
- **Ferramentas & Repos:** `#34D399` / `#10B981` (`--mf-accent-tools`)
- **Focus Ring (WCAG AA):** `#38BDF8` (`--mf-focus-ring`)

## 2. Typography

- **Display / Headings:** `Space Grotesk` (600–700), tight controlled tracking (`-0.025em` on `h1`, `-0.015em` on `h2`), `text-wrap: balance`.
- **Body / UI:** `Plus Jakarta Sans` (400–600), comfortable reading measure (`62ch–72ch`), `line-height: 1.6` for prose, `text-wrap: pretty`.
- **Numbers & Counters:** `font-variant-numeric: tabular-nums` on all stats, badges, counts, and tables.
- **Minimum Interface Size:** `13px` (`0.8125rem`) floor across all labels, chips, and captions.
- **Heading Hierarchy:** Strict `h1 -> h2 -> h3` without skipped levels; single visible `h1` per view.

## 3. Shape, Elevation & Spacing

- **Radii Scale:** `8px` inputs/buttons · `12px` cards/thumbnails · `16px` major panels · `9999px` nav pills & filter chips.
- **Elevation Discipline:** Define cards with **either** a quiet 1px hairline border **or** a soft neutral shadow — never a thick colored border + wide colored glow shadow together.
- **Flatten Nested Cards:** Avoid putting bordered cards inside bordered cards inside bordered cards. Use spacing, typography, and `1px` dividers (`border-white/10`) to group related info.
- **Spacing Rhythm:** Tight gaps within a group (`8px–12px`), generous breathing room between distinct sections (`32px–56px`).

## 4. Motion Craft

- **Curves:** `--mf-ease-out: cubic-bezier(0.2, 0, 0, 1)` for UI transitions (`150ms–220ms`).
- **Tactile Feedback:** Subtle `translateY(-1px)` on hover and `scale(0.98)` on active press for buttons; smooth `translateY(-2px)` on `.card--v2`.
- **No Decorative Motion:** Never use `animate-ping`, `animate-pulse`, or `animate-bounce` on static badges or status dots.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` override.

## 5. Anti-Slop Guardrails (Mandatory)

1. **No gradient text fills** (`bg-clip-text text-transparent`) on headlines — use solid high-contrast color + weight/size for emphasis.
2. **No biscuit pills above `h1`** — use plain typographic eyebrows (`13px`, uppercase, subtle tracking, muted/accent text) instead of pill containers above main titles.
3. **No pulsing status dots** on static labels.
4. **No colored neon glow shadows** (`shadow-brand-red/30`, `shadow-pink-600/30`, `shadow-indigo-600/20`) on buttons or cards.
5. **No giant emojis as card covers or filter-pill clutter** — reserve icons for purposeful SVG indicators and clean text labels.
6. **No stub orphan words on headings** — apply `text-wrap: balance` to headings and `text-wrap: pretty` to paragraphs.
