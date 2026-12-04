import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan: one line, 128 characters. Every clause earns its place against
// the judge's brief: the $25 is fully spent (5 x $5 games), the route is a
// concrete flip (buy used, list at $12 on Facebook Marketplace, starting
// today), the numbers are checkable ($45-$60 if all five sell, $40+ even
// if two only move at the $8 fallback), and the fallback is dated (day 4),
// so the first step starts within a day and a miss still pays.
const LINE =
  "Buy 5 used games at $5 each, list each at $12 on Facebook Marketplace today, cut unsold to $8 on day 4; target $45-$60 by day 7.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate requires 1-240 characters, a single line, not only whitespace.
// Keep it tighter (1-140) so the plan stays one breath. Fail loudly here
// instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`line must be one line of 1-140 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
