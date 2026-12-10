# AI Taste Critique & Visual Verification Checklist

Use this rubric after rendering any AI-generated UI in a real browser (light + dark mode, desktop + mobile viewport).

## 1. First-Second Squint Test
- [ ] Can you immediately identify the single primary focal point and primary action?
- [ ] Does the screen feel calm rather than shouting from every corner?

## 2. Color & Contrast Discipline
- [ ] Are at least 85–90% of pixels neutral background/surface/ink?
- [ ] Is the accent color reserved only for primary actions, active states, and genuine semantic alerts?
- [ ] In dark mode, are borders still legible and accent saturation toned down?

## 3. Typography & Alignment
- [ ] Do display headings have tightened letter-spacing (`-0.02em` to `-0.03em`)?
- [ ] Are body paragraphs capped around `55–68ch`?
- [ ] Do all metrics, prices, and table columns use `tabular-nums` and consistent decimal precision?

## 4. Container & Chrome Diet
- [ ] Zero cards nested inside cards?
- [ ] Zero decorative emojis in UI chrome?
- [ ] Zero generic "AI-powered / Magic" filler badges?

## 5. AI-Native Ergonomics
- [ ] If the user is tuning parameters or comparing options, is there an interactive control/matrix rather than a text wall?
- [ ] If an agent performs an irreversible action, is the blast radius and diff surfaced clearly before execution?
