# DESIGN.md — Reusable AI UI/UX Constraint Template

> Drop this file into the root of any project and instruct your coding agent:
> **"Read `DESIGN.md` before writing any HTML/CSS/UI component, and audit your rendered screenshot against Section 5."**

## 1. Visual Archetype & Mood
- **Archetype**: Swiss-Japanese Architectural Editorial (calm, high-signal, tactile)
- **Color Budget**:
  - `90%` Neutral canvas & surface (`#f6f5f0` / `#ffffff` in light, `#111110` / `#181816` in dark)
  - `9%` Structural 1px hairlines (`#dfddd5` / `#2a2a26`)
  - `1%` Single restrained accent (`#b84222` or domain-specific primary) reserved strictly for the primary CTA and active indicator

## 2. Typography & Optical Alignment
- **Modular Scale**: `1.250` (Major Third) — Body `15px`, H2 `23–28px`, Display H1 `34–52px`
- **Tracking & Measure**:
  - Display headings: `letter-spacing: -0.025em`, `line-height: 1.12`
  - Body prose: `line-height: 1.65`, `max-width: 62ch`
  - All numbers, tables, KPIs, timestamps: `font-variant-numeric: tabular-nums`

## 3. Layout, Spacing & Geometry
- **Base Rhythm**: `8px` grid (`8 / 12 / 16 / 24 / 32 / 48 / 64px`)
- **Container Diet**: Never nest cards inside cards. Prefer 1px hairline rules and generous negative space.
- **Border Radius Discipline**: Consistent `6px–10px` radius; never mix sharp `2px` boxes with `999px` pill containers arbitrarily.

## 4. AI-Native Interaction Rules
- Prefer **direct manipulation** (sliders, structured comparison matrices, inline diff previews) over walls of prose whenever the user is comparing, tuning, or deciding.
- Separate actions by **reversibility tier**:
  - Read-only: silent execution + compact status line
  - Reversible write: optimistic execution + 1-click undo toast
  - Irreversible / external side-effect: explicit confirmation card with blast-radius summary and structured diff

## 5. Strict Negative Constraints (Anti-Slop)
- **NO** purple/pink neon gradients or colored glow box-shadows.
- **NO** decorative emojis in headings, tabs, buttons, or metric tiles (use crisp 1.75px monochrome SVG icons).
- **NO** generic marketing filler badges ("AI Powered", "Next-Gen", "10x Faster").
- **NO** more than one primary filled CTA button per viewport section.
