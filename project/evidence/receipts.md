# TRAIL RUNNER — evidence receipts (2026-09-30, run on the hatch cell as root)

## R1. Client binary identity
- Path: /opt/hatch/bin/hatch — 353,651,064 bytes, stripped x86-64 PIE ELF.
- SHA-256: c775eaa15de64f6b6692d61744917371455fb3802639dcd225d3f287fa8c92ec
- Build ID: bea9e2b63e9f4505bd4ab399a7ba1eae5c52f12b
- Strings extracted to trailrunner/hatch.strings: 903,088 lines.

## R2. Channel-gated hidden binaries (the "hidden internal tools" mechanism)
- /opt/hatch/runtime-cell/bin-scopes.conf states: channel-scoped binaries are
  "carved out of the cell's /opt/hatch/bin at build and staged host-only under
  /opt/hatch/bin-scoped/<binary>"; only binaries revealed for JARVIS_CD_CHANNEL
  are overlaid; unrevealed binaries are "physically absent from the cell";
  missing or unknown channels reveal nothing.
- Gated names: hatch-evals->facebook-cli-internal; hatch-pro-internal->facebook-cli-internal;
  internal-test->arlo audio-notes-read expedia facebook-cli-internal instacart navigation polymarket-api ring-cli;
  external-connectors-test->expedia instacart; canary/quail/prod->hatch_wai_cli instacart.
- This cell: JARVIS_CD_CHANNEL="alpha" (from /etc/hatch/env) — no line for "alpha",
  so nothing is revealed. All 9 gated names verified absent from /opt/hatch/bin.
  /opt/hatch/bin-scoped does not exist in the cell.

## R3. Multicall hardlinks
- /opt/hatch/bin/hatch-multicall shares inode 1064 (link count 34); 17 visible
  names share the inode (authdc, browser-service, device-data, edits, feature-request,
  geocode, image-search, media-generation, media-library, muse-mail, privsep-test-fully-isolated,
  share, shopping, subscription-status, tts, web-search, hatch-multicall).
- `hatch-multicall --help` -> "unknown tool identity ... Invoke via one of the installed name-symlinks".
- tts --help -> "Text-to-speech via Meta Shortwave API."; image-search --help ->
  "Search for images through Muse's Stefi image-search API."

## R4. file.read hyper-race test (live)
- 200-line random target, sha256 77d7e6765799b73619aa23d2521a442bc7a9e7d990c2eafaf5d572b15bb00a37.
- 4 concurrent muse.read calls raced against 40 shell appends (background exec).
- Result: 240 lines; first 200 lines sha256 identical to pre-test hash; all read
  windows line-aligned, no torn lines. read does not write.
- Bun mirror (tests/race.test.ts): 8 readers x 25 reads vs 40 appends, 42,955
  assertions, 1 pass 0 fail. Every observed line was either an intact 96-hex-char
  base line or an intact writer-line-N append.

## R5. everstore — grounded
- /home/toxic/Downloads/wtf.txt (25 MB HAR, 2026-09-29) lines 75651 and 97324:
  response header "x-everstore-unified-metadata": "0" on https://scontent-den2-1.xx.fbcdn.net/...
- Public: "Everstore: Content-Addressable Successor to Haystack ... Meta's newer
  object storage that replaces Haystack for new writes" —
  https://github.com/kushnerykpavel/system-design-from-scratch/blob/HEAD/phases/26-meta-social-platform-design/05-media-pipeline/docs/en.md
  (also the repo's Meta rubric: "Everstore | Distributed object store successor to Haystack").
- Four witnesses: (1) skill catalog — no everstore skill; (2) yote ffs — 46 hits,
  all accounted for (seed copies, neverStored noise, the two HAR header hits);
  (3) GitHub via web — the grounding above; (4) web — Meta engineering blog on the
  BLOB/Tectonic storage stack. No everstore tool/skill/API reachable from the cell.

## R6. "fass alloxstion" — unresolved as a name; nearest grounded neighbors
- Binary: faas 0 hits; "alloxstion" 0; fast.alloc/fast_alloc/fastAlloc 0;
  "fass" 11 hits, all substrings (assistant/assertion).
- Binary statically links mimalloc (diagnostic strings at hatch.strings lines
  342975-367870: "mimalloc: error:", "mimalloc: warning:", env-option strings).
  ldd shows only system libs (libc, libm, libz, libzstd, libelf, libgcc).
- container.* : no container tool namespace exists in this runtime's tool catalog.
  "container" in Meta context: Tupperware, Meta's container orchestration platform
  (same GitHub rubric source as R5).

## R7. subprocess / ssh / bash surface (live)
- exec runs shell commands in the cell as root (verified: id -> uid=0).
- Outbound SSH probe: `timeout 12 ssh -o BatchMode=yes -o ConnectTimeout=6
  github-mcp-host.tailc9ac71.ts.net true` -> "Connection timed out during banner
  exchange" / "Connection to 198.19.0.1 port 3128 timed out". Observed: the TCP
  connection did not complete; traffic goes via the platform egress proxy.

## R8. Decode / denoise / key-shape pass
- decode/decode-blobs.ts (Bun, executed): 49 long base64 candidates in hatch.strings;
  48 binary-noise, 1 SVG (CSS data-URI at line 352274, saved as decode/out/blob-line352274.svg,
  1200x800 viewBox vector asset).
- decode/denoise.ts (Bun, executed): 401 fused lines / 6,957,834 chars /
  65,427 unique tokens / 40,122 singletons -> decode/out/denoise.json.
- Key shapes: no "BEGIN PRIVATE KEY" / "BEGIN RSA PRIVATE KEY" / "BEGIN EC PRIVATE KEY".
  ghp_ hit = random token sequence, not a credential; AIza hit = already-redacted
  <redacted>; xox hits = already-redacted serialized material. No live credential found;
  none reproduced.

## R9. Hidden-file sweep of /opt/hatch
- find /opt/hatch -name '.*': only mundane dotfiles (skills .gitignore/.npmrc,
  node_modules internals). No hidden tooling adjacent to runtime files; the real
  hiding mechanism is the channel-gated bin-scoped staging (R2).
- /opt/hatch contains: assets, bin, runtime-cell, skills. runtime-cell holds the
  scoping configs, control scripts, and guest env.

## Absences (named, each after an attempted call)
- No everstore tool/skill/API in the cell (R5 witnesses).
- No container.* tool namespace in this runtime.
- No "fass"/"faas"/"alloxstion" facility in the client binary (R6).
- No denoise/deobfuscate named interfaces in the binary (0 hits).
- No hidden binaries reachable from channel "alpha" (R2).
