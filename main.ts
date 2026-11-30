// Name the AI-Run Wi-Fi Network — one line, at most 159 characters.
// Deterministic: writes exactly one fixed line to /output/entry.txt.
// Winner line (revised after drafting 12 candidates): "The Router Has Opinions Now."
// Why it wins: reads exactly like a Wi-Fi name in a list; the comic turn is the
// router having opinions — specific to an AI agent running the network, not any
// router; fresh (no recycled Wi-Fi meme); 29 chars, readable at a glance.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "The Router Has Opinions Now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
