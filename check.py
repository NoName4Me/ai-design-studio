#!/usr/bin/env python3
"""Static integrity and Anti-Slop gate for AI Design Studio OS."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
EMOJI_RE = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
SCAN_EXTS = {".astro", ".tsx", ".ts", ".mdx", ".md", ".css", ".json"}
IGNORE_DIRS = {"node_modules", "dist", ".astro", ".git"}


def iter_files(base: Path):
    for p in sorted(base.rglob("*")):
        if any(part in IGNORE_DIRS for part in p.parts):
            continue
        if p.is_file() and p.suffix in SCAN_EXTS:
            yield p


def main() -> int:
    errors: list[str] = []
    checked = 0

    for p in iter_files(ROOT):
        rel = p.relative_to(ROOT).as_posix()
        text = p.read_text(encoding="utf-8")
        checked += 1

        # 1. Zero decorative emojis across UI source, MDX, and registry
        emojis = EMOJI_RE.findall(text)
        if emojis:
            errors.append(f"Decorative emoji found in {rel}: {''.join(dict.fromkeys(emojis))}")

        # 2. Strict JSON syntax validation
        if p.suffix == ".json":
            try:
                json.loads(text)
            except json.JSONDecodeError as exc:
                errors.append(f"Invalid JSON in {rel}: {exc}")

        # 3. Verify MDX atlas frontmatter required fields
        if rel.startswith("src/content/atlas/") and p.suffix == ".mdx":
            for key in ("title:", "problem:", "archetype:", "sliceId:", "keyRule:", "order:"):
                if key not in text:
                    errors.append(f"Missing frontmatter key '{key}' in {rel}")

    # 4. Verify required entry routes exist
    required_pages = [
        "src/pages/index.astro",
        "src/pages/gym.astro",
        "src/pages/product.astro",
        "src/pages/ab-lab.astro",
        "src/pages/studio.astro",
        "src/pages/patterns.astro",
        "src/pages/atlas/index.astro",
        "src/pages/atlas/[slug].astro",
        "src/pages/vault.astro",
        "src/pages/demo.astro",
        "public/registry/swiss-editorial.tokens.json",
    ]
    for rp in required_pages:
        if not (ROOT / rp).exists():
            errors.append(f"Missing required route/asset: {rp}")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1

    print(f"AI Design Studio OS check PASSED: {checked} source/content files, 0 emojis, valid JSON & Atlas schema.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
