// decode-blobs.ts — extract and classify long base64 runs from hatch.strings
// Run: bun decode-blobs.ts <path-to-hatch.strings> <out-dir>
import { readFileSync, writeFileSync, mkdirSync } from "fs";

const [stringsPath, outDir] = process.argv.slice(2);
if (!stringsPath || !outDir) { console.error("usage: bun decode-blobs.ts <strings> <outdir>"); process.exit(1); }
mkdirSync(outDir, { recursive: true });

const text = readFileSync(stringsPath, "utf8");
const lines = text.split("\n");
const b64re = /^[A-Za-z0-9+/]{120,}={0,2}$/;
type Hit = { line: number; len: number; kind: string; note: string };
const hits: Hit[] = [];
let decoded = 0;

function kindOf(buf: Buffer): string {
  const head = buf.subarray(0, 16).toString("latin1");
  if (head.startsWith("<svg") || buf.subarray(0, 100).toString("latin1").includes("<svg")) return "svg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  if (buf[0] === 0x1f && buf[1] === 0x8b) return "gzip";
  if (head.startsWith("PK")) return "zip";
  if (/^[\x20-\x7e\r\n\t]+$/.test(buf.subarray(0, Math.min(buf.length, 4000)).toString("latin1"))) return "ascii-text";
  return "binary-noise";
}

for (let i = 0; i < lines.length; i++) {
  const t = lines[i].trim();
  const cands: string[] = [];
  if (b64re.test(t)) cands.push(t);
  // embedded data-URI payloads: base64,<blob>
  for (const m of lines[i].matchAll(/base64,([A-Za-z0-9+/]{120,}={0,2})/g)) cands.push(m[1]);
  for (const c of cands) {
    let buf: Buffer;
    try { buf = Buffer.from(c, "base64"); } catch { continue; }
    if (buf.length < 60) continue;
    const kind = kindOf(buf);
    hits.push({ line: i + 1, len: c.length, kind, note: buf.subarray(0, 60).toString("latin1").replace(/[^\x20-\x7e]/g, ".") });
    if ((kind === "svg" || kind === "png") && decoded < 20) {
      writeFileSync(`${outDir}/blob-line${i + 1}.${kind === "svg" ? "svg" : "png"}`, buf);
      decoded++;
    }
  }
}

const byKind: Record<string, number> = {};
for (const h of hits) byKind[h.kind] = (byKind[h.kind] ?? 0) + 1;
writeFileSync(`${outDir}/inventory.json`, JSON.stringify({ total: hits.length, byKind, hits: hits.slice(0, 500) }, null, 1));
console.log(JSON.stringify({ total: hits.length, byKind, saved: decoded }));
