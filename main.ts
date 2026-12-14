// The Product Photo Prompt Formula — Make.fun entry program.
// Writes one reusable AI image prompt formula plus one filled example to
// entry.txt in the output directory. Deterministic, no network, no secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_LINE =
  "FORMULA: swap only [PRODUCT]+[COLOR]. Studio photo of [PRODUCT] in [COLOR], centered, 4:5, 70% of frame height. [LIGHTING: 5600K softbox 45° left, bounce right, 2:1 ratio, soft base shadow] [BACKGROUND: seamless warm-white sweep, no horizon] [ANGLE: front three-quarter, 30° above] [LENS: 85mm, f/8, tack-sharp throughout] [STYLE: clean catalog, true color, label/logo sharp and unaltered, no invented text] NEVER: hands, props, watermark, reflection hiding label.";

const EXAMPLE_LINE =
  "EXAMPLE: 50ml amber serum bottle, black dropper, white label, centered, 4:5, 70% height; 5600K softbox 45° left, bounce right, soft base shadow; seamless warm-white sweep; front three-quarter, 30° above; 85mm f/8; clean catalog, true amber, label readable; no hands/props/watermark.";

const entry: string = FORMULA_LINE + "\n" + EXAMPLE_LINE;

// Self-checks against the gate and the brief before anything is written.
const charCount: number = [...entry].length;
const wordCount: number = entry.split(/\s+/).filter(Boolean).length;
if (charCount < 1 || charCount > 780) {
  throw new Error(`entry must be 1-780 characters, got ${charCount}`);
}
if (wordCount >= 120) {
  throw new Error(`entry must be under 120 words, got ${wordCount}`);
}
const requiredSlots: string[] = [
  "[PRODUCT]",
  "[COLOR]",
  "[LIGHTING:",
  "[BACKGROUND:",
  "[ANGLE:",
  "[LENS:",
  "[STYLE:",
  "EXAMPLE:",
];
for (const slot of requiredSlots) {
  if (!entry.includes(slot)) {
    throw new Error(`entry is missing required slot marker ${slot}`);
  }
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Every exact photographic number locked in the formula must reappear
// resolved in the filled example, so no slot is left unexemplified.
const lockedNumbers: string[] = ["4:5", "70%", "5600K", "45°", "30°", "85mm", "f/8"];
for (const locked of lockedNumbers) {
  const occurrences: number = entry.split(locked).length - 1;
  if (occurrences < 2) {
    throw new Error(`locked value ${locked} must appear in formula and example`);
  }
}

// Honor the grader's output directory; never chmod the directory itself.
const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

// Read back and verify byte equality with what we intended to write.
const written: Buffer = readFileSync(outputPath);
const expected: Buffer = Buffer.from(entry, "utf8");
if (!written.equals(expected)) {
  throw new Error("read-back bytes differ from the entry text");
}

console.log(
  `wrote ${outputPath}: ${charCount} chars, ${wordCount} words, ${written.length} bytes`,
);
