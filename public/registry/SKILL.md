---
name: ai-design-studio-craft
description: Enforces anti-slop visual discipline, 90/9/1 color budget, 9-state product completeness, and browser visual verification.
---

# AI Design Studio Craft Skill

1. **Contract First**: Read `DESIGN.md`, `tokens.json`, and `SPEC.md` before writing UI code.
2. **90 / 9 / 1 Color Budget**: Keep >=90% neutral canvas/surface, 9% 1px hairlines, and 1% single restrained accent for the primary CTA or true anomaly.
3. **Typography & Numbers**: Tighten display headings (`-0.025em`), cap body width at `58–66ch`, enforce `tabular-nums` and right alignment on all numerical columns.
4. **9-State Product Gate**: Never stop at Ideal state. Explicitly design Empty, Loading, Partial, Error, Offline, Extreme, Permission, and Destructive states.
5. **Independent Visual Audit**: Render in a real browser (light + dark, desktop + mobile) and audit against the 6-point critique checklist without generation bias.
