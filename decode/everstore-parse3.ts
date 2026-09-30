import { readFileSync } from "fs";
let raw = readFileSync("/home/toxic/Downloads/wtf.txt", "utf8");
raw = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
const har = JSON.parse(raw);
const entries = har.log.entries;
console.log("entries:", entries.length, "| page:", har.log.pages?.[0]?.title);
const hits = [];
for (const e of entries) {
  for (const h of (e.response?.headers || [])) {
    if (/everstore/i.test(h.name)) hits.push({ url: e.request.url.split("?")[0].slice(0,90), status: e.response.status, name: h.name, value: String(h.value).slice(0,50), http: e.request.httpVersion, ip: e.serverIPAddress });
  }
}
console.log("everstore response-header hits:", hits.length);
console.log(JSON.stringify(hits, null, 1));
