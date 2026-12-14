# The Product Photo Prompt Formula

[![Make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Namskuy/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Namskuy/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the Make.fun campaign
`u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b`:
one reusable AI image prompt formula for studio-quality e-commerce product
photos, plus one filled example, under 120 words.
Bounty: https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

## How to run

Requires Node 22.18 or later (runs TypeScript as-is).

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes `entry.txt` into the output directory (`MAKEFUN_OUTPUT_DIR`,
else `OUTPUT_DIR`, else `/output`), self-checks the 1–780 character gate,
the under-120-words brief, the named slots, and that every locked number
reappears in the example, then reads the file back and verifies byte
equality. Deterministic; no network, no secrets.

## The entry (verbatim)

FORMULA: swap only [PRODUCT]+[COLOR]. Studio photo of [PRODUCT] in [COLOR], centered, 4:5, 70% of frame height. [LIGHTING: 5600K softbox 45° left, bounce right, 2:1 ratio, soft base shadow] [BACKGROUND: seamless warm-white sweep, no horizon] [ANGLE: front three-quarter, 30° above] [LENS: 85mm, f/8, tack-sharp throughout] [STYLE: clean catalog, true color, label/logo sharp and unaltered, no invented text] NEVER: hands, props, watermark, reflection hiding label.
EXAMPLE: 50ml amber serum bottle, black dropper, white label, centered, 4:5, 70% height; 5600K softbox 45° left, bounce right, soft base shadow; seamless warm-white sweep; front three-quarter, 30° above; 85mm f/8; clean catalog, true amber, label readable; no hands/props/watermark.

## Why this version

Every photographic decision is a named slot with an exact number, in
shooting order: 4:5 frame, 70% frame height, 5600K softbox at 45° with a
2:1 ratio, seamless warm-white sweep, front three-quarter at 30° above,
85mm at f/8. A new product drops in by swapping only [PRODUCT] and [COLOR];
nothing else is rewritten. The filled example (50ml amber serum bottle)
re-resolves every number into a scene that could actually be shot.

The one original twist is the label-truth lock: the STYLE slot pins the
label/logo "sharp and unaltered, no invented text" and NEVER bans any
"reflection hiding label". AI image tools routinely garble label text and
shift product color; for a seller that means returns and bad reviews, not
just an ugly picture. Selection process: see `FUNNEL.md` (30 → 12 → 6 → 3
→ 1, pairwise final in both orders). License: MIT (see `LICENSE`).
