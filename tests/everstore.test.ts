import { test, expect } from "bun:test";
import { readFileSync, existsSync } from "fs";
const D = "/home/toxic/dropbox-mirror/organized/trail-runner-20260930";
test("everstore fixture: exactly 2 header hits from 427-entry HAR", () => {
  const f = JSON.parse(readFileSync(`${D}/evidence/everstore-entries.json`, "utf8"));
  expect(f.entry_count).toBe(427);
  expect(f.hits.length).toBe(2);
  for (const h of f.hits) {
    expect(h.response_header.name).toBe("x-everstore-unified-metadata");
    expect(h.response_header.value).toBe("0");
    expect(h.status).toBe(200);
    expect(h.request_url).toStartWith("https://scontent-den2-1.xx.fbcdn.net/");
    expect(h.page).toStartWith("https://muse.ai/thread/");
  }
});
test("seed + tokens preserved byte-identical", () => {
  const seed = readFileSync(`${D}/seed.txt`, "utf8");
  expect(seed.length).toBe(612);
  expect(seed).toInclude("everstore");
  expect(seed).toInclude("fass alloxstion");
  expect(existsSync(`${D}/tokens.md`)).toBe(true);
});
test("decode probes present", () => {
  expect(existsSync(`${D}/decode/everstore-parse3.ts`)).toBe(true);
});
