import { readFileSync } from "fs";
const raw = readFileSync("/home/toxic/Downloads/wtf.txt", "utf8");
const entries: any[] = [];
const re = /\{"startedDateTime"[\s\S]*?\}\s*\}(?=\s*,\s*\{"startedDateTime"|\s*\]\s*\})/g;
let m; let count = 0;
while ((m = re.exec(raw)) && count < 200000) { count++; try { entries.push(JSON.parse(m[0])); } catch {} }
console.log("parsed entries:", entries.length);
const hits: any[] = [];
for (const e of entries) {
  const hdrs = (e.response?.headers || []).concat(e.request?.headers || []);
  for (const h of hdrs) {
    if (/everstore/i.test(h.name || "")) {
      hits.push({ url: e.request?.url?.slice(0,120), status: e.response?.status, hname: h.name, hval: String(h.value).slice(0,40), initiator: e._initiator?.type || e._initiator, method: e.request?.method });
    }
  }
}
console.log("everstore hits:", hits.length);
console.log(JSON.stringify(hits, null, 1));
