// denoise.ts — token inventory of the fused dictionary/resource line(s) in hatch.strings
// Splits giant fused-token lines into tokens, counts frequencies; singletons in a
// concatenated blob read as noise. Reproducible: same input -> same JSON.
import { readFileSync, writeFileSync, mkdirSync } from "fs";

const [stringsPath, outDir, maxLen = "4000"] = process.argv.slice(2);
if (!stringsPath || !outDir) { console.error("usage: bun denoise.ts <strings> <outdir> [minLen]"); process.exit(1); }
mkdirSync(outDir, { recursive: true });

const lines = readFileSync(stringsPath, "utf8").split("\n");
const minLen = parseInt(maxLen, 10);
const freq = new Map<string, number>();
let fusedLines = 0, fusedChars = 0;

for (const line of lines) {
  if (line.length < minLen) continue;
  fusedLines++;
  fusedChars += line.length;
  for (const tok of line.split(/[^A-Za-z0-9_]+/)) {
    if (tok.length < 3) continue;
    freq.set(tok, (freq.get(tok) ?? 0) + 1);
  }
}

const entries = [...freq.entries()].sort((a, b) => b[1] - a[1]);
const singletons = entries.filter(([, c]) => c === 1).length;
writeFileSync(`${outDir}/denoise.json`, JSON.stringify({
  fusedLines, fusedChars, uniqueTokens: entries.length, singletons,
  top50: entries.slice(0, 50),
  singletonSample: entries.filter(([, c]) => c === 1).slice(0, 50).map(([t]) => t),
}, null, 1));
console.log(JSON.stringify({ fusedLines, fusedChars, uniqueTokens: entries.length, singletons }));
