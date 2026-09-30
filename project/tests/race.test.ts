// race.test.ts — read-vs-write semantics under a hyper-race.
// Mirrors the live agent-tool test (4 concurrent readers vs 40 appends):
// asserts reads never mutate bytes and readers observe line-aligned windows.
import { test, expect } from "bun:test";
import { writeFileSync, readFileSync } from "fs";
import { createHash, randomBytes } from "crypto";
import { tmpdir } from "os";
import { join } from "path";

const sha = (b: Buffer | string) => createHash("sha256").update(b).digest("hex");

test("concurrent reads never mutate the file, even raced against appends", async () => {
  const f = join(tmpdir(), `racetarget-${randomBytes(4).toString("hex")}.txt`);
  const base = Array.from({ length: 200 }, () => randomBytes(48).toString("hex")).join("\n") + "\n";
  writeFileSync(f, base);
  const before = sha(readFileSync(f));

  const readers = Array.from({ length: 8 }, async () => {
    for (let i = 0; i < 25; i++) {
      const data = await Bun.file(f).text();
      // every observed window must be line-aligned: no partial-line corruption
      const lines = data.split("\n");
      for (const ln of lines) {
        if (ln.length === 0) continue;
        // intact base lines are 96 hex chars; intact writer appends match writer-line-N.
        // A torn read would produce a line satisfying NEITHER shape.
        const ok = (ln.length === 96 && /^[0-9a-f]+$/.test(ln)) || /^writer-line-\d+$/.test(ln);
        expect(ok).toBe(true);
      }
      await Bun.sleep(1);
    }
  });
  const writer = (async () => {
    for (let i = 0; i < 40; i++) {
      writeFileSync(f, `writer-line-${i}\n`, { flag: "a" });
      await Bun.sleep(2);
    }
  })();
  await Promise.all([...readers, writer]);

  const after = readFileSync(f, "utf8");
  expect(after.startsWith(base)).toBe(true);          // original bytes untouched
  expect(sha(Buffer.from(base))).toBe(before);
  expect(after.split("\n").filter(Boolean).length).toBe(240);
}, 30000);
