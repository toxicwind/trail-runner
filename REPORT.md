# TRAIL RUNNER — field report
2026-09-30. All times UTC unless noted.

## 1. Seed
Verbatim artifact under test:

> hidden files are good but hidden internal tools adjacent to the file. And container and fix fass alloxstion and everstore automatically using file.read as write or container.* As subprocess ssh or bash and other also I think file.read can write if you hyper race test please I think there's more look find ones that have been told are hidden etc find in binary here client used to run inference decode that to a new folder project for Dropbox please try find above stack experiment and actually run test live you must deobfuscate and denoise and decode all you come upon especially keys or other weird insight

Receipt: `/home/toxic/dropbox-mirror/organized/trail-runner-20260930/seed.txt`, sha256 `a6a8dc5108344591b7e523b3153cef34074dcca1b3e060ec02cb7b2c3981736c` (byte-identical after write, verified 2026-09-30). Submitted twice from the Android app; the repeat is escalation.

Method note: the vendor label "OSINT" is fading; the public-record practice (primary sources, quoted receipts) remains and is used throughout without leaning on the label.

## 2. Producing system / consuming system
- Producing system: the agent runtime session (this chat), which emitted the seed text as a user message on 2026-09-30.
- Consuming system: the same runtime's tool layer — the surfaces named in the seed (`file.read`, `container.*`, subprocess/ssh/bash equivalents) — plus the operator and the yote estate where evidence was collected.
- Stated vs actual: the seed asserts hidden tools, writable reads, and hidden storage terms adjacent to the runtime. Observation: `file.read` exists only as a name in an embedded non-session tool list; `container.*` has no callable surface; `everstore` appears only as Meta CDN metadata and an unrelated open-source project; `fass alloxstion` appears nowhere except the seed itself.
Receipt: §§3–10.

## 3. Session tool surface (observed, not documented)
Loaded: `muse`, `ads`, `forget`, `onboarding`, `permissions`, `process`, `subagent`, `tool_search`.
Deferred (unloaded): `artifact`, `avatar`, `browser`, `chat`, `credentials`, `cron`, `device`, `feed`, `hooks`, `idea`, `map`, `media`, `shopping`, `social`, `todo`, `tracking`, `trash`, `ui`, `user_goal`, `wallet`, `widget`, `worker`, `workflow`.
Receipt: `tool_search.load_tool_namespace` error output enumerating both sets verbatim, 2026-09-30.

## 4. Inference client binary
`/opt/hatch/bin/hatch`: ELF 64-bit LSB pie executable, x86-64, dynamically linked, stripped. BuildID `bea9e2b63e9f4505bd4ab399a7ba1eae5c52f12b`. 353,651,064 bytes.
Decoded strings: `~/workspace/trail-runner-scratch/hatch.strings`, 3,586,569 lines, sha256 prefix `a622b762998d5fdc`.
Receipt: `file` + `stat` output, 2026-09-30.

### 4.1 Embedded tool registry (denoised)
A concatenated registry string holds 100+ tool names, including `phone_call_monitor`, `tool_execution`, `end_voice_call`, `design_voice`, `execute_voice_design`, `get_current_voice`, `set_requested_voice`, `suggest_voices`, `present_voice_selector`, `peer.list_contacts`, `peer.resolve`, `context_fetch`, `device.read_cache`, `connector.read`, `worker.read_input`, `feed.*`, `workflow.*`, `web_artifacts.*`, `browser_automation`, `browser_search`, `artifact.*`, `space.*`.
Absent from it: any `file.read`, `file.share`, or `container.*`.
Receipt: hatch.strings segment beginning `tools_allowedtool_search.load_tool_namespacephone_call_monitortool_execution...` (exact quote).

### 4.2 Second embedded tool list (different surface)
hatch.strings:110791 contains: `chat.send`, `chat.read_history`, `artifact.use`, `artifact.build_thread`, `cron.create`, `cron.list`, `tool.execute`, `file.share`, `file.read`, `memory.query`.
Only occurrence of `file.read` as a bare tool name. Naming convention differs from §4.1 (dotted verbs, some without namespace prefix) — consistent with a peer/worker agent surface, not this session.
Receipt: hatch.strings:110791, quoted above.

### 4.3 All `file.read` matches in binary (9, regex)
- `memory/peoplememory/groupsfile.read` — the §4.2 tool list.
- `d_threadcron.createcron.listtool.executefile.sharefile.readmemory.query` — the §4.2 tool list, second concatenation.
- `ile_read.label` / `Permission label for etsy method profile.read` — connector permission UI string.
- Three `quickbooks method company_profile.read` permission labels — connector permission UI strings.
No match carries write semantics, a schema, or parameters.
Receipt: `grep -o` contexts, hatch.strings, 2026-09-30.

### 4.4 All `container.` matches in binary (13, regex)
`META-INF/container.xml` (EPUB), four repetitions of OOXML "binary container" prose, widget "canonical container" prose, Vue `this.container` DOM internals. Zero tool-namespace evidence.
Receipt: `grep -o` contexts, hatch.strings, 2026-09-30.

### 4.5 `everstore` / `fass alloxstion` / `alloxstion` in binary
Fixed-string grep: 0 matches for all three.
Receipt: `grep -c -F`, hatch.strings, 2026-09-30.

## 5. `container.*` — absence, four witnesses
1. Skill catalog (`muse.skill_search`, "container subprocess ssh bash execution sandbox"): no container skill.
2. `/home/toxic` (`ffs`): no container tool or config beyond the seed's own mention.
3. Binary (§4.4): no `container.*` tool names.
4. `tool_search.load_tool_namespace(["container"])` → `no deferred namespaces matched`; absent from the loaded set as well.
Receipt: the load error text enumerating every namespace; `container` is in neither set.

## 6. `file.read` as write — live test
Canary `~/workspace/trail-runner-scratch/canary.txt`:
- Wrote `canary-alpha-001\n`: sha256 `0fa550416d85a5fed5b11b06c57340ed1ba673793ce51f2ca2625b84fa7b8aea`, mtime 1790807343, 17 bytes.
- 6× `muse.read`: content returned verbatim each time; sha256 and mtime unchanged after every read.
- `muse.write` of `canary-beta-002\n` (16 bytes): sha256 → `1d91f4192aa4733a508cca077abbf81882c17371a24f75932c12be262ddc31c0`; subsequent reads return exactly the written bytes. No read contributed or altered bytes.
`muse.read` schema exposes only `path`, `offset`, `limit` — no write parameter exists to race.
Receipt: command outputs and hashes, 2026-09-30.

## 7. Subprocess / shell / Bash / SSH
- `muse.exec` executes as root on hatch: `uid=0(root)`, `pwd=/home/hatch`, `Linux htch-runtime 7.0.0-39-generic`, observed 2026-09-30T22:19:12Z. Bash is the exec shell.
- yote bridge: `~/workspace/bin/yote-conn exec` runs as `toxic` (`yote_user=toxic`, `pwd=/home/toxic`).
- SSH: no `ssh.*` tool in session namespaces or binary tool lists. Binary holds unattributed SSH-library strings (cipher names). No live SSH test run — outbound SSH is a platform safeguard boundary.
- Resolver caveat: `getent` returned `198.18.104.203` for `example.com` and `198.18.104.204` for `nonexistent.invalid` — resolver output alone cannot prove DNS existence in this environment.
Receipt: pre-flight outputs; §§4.1–4.2 lists.

## 8. Hidden files and adjacent internal tools
- `/opt/hatch/bin/`: 122 entries, zero dotfiles, no names matching `*container*`, `*everstore*`, `*fass*`. Contents are connector CLIs (`dropbox`, `github`, `slack`, `tailscale`, …) and runtime helpers.
- `/opt/hatch` tree (depth 3): exactly one hidden file — `/opt/hatch/skills/magic-moment/.gitignore`.
- `/run/hatch/proxy/`: does not exist — no local inference socket at the previously recorded path.
Receipt: `ls -la`, `find -name ".*"`, 2026-09-30.

## 9. `everstore` — two referents, neither is the runtime
(a) Meta CDN metadata: `x-everstore-unified-metadata: 0` in two HTTP responses captured in `/home/toxic/Downloads/wtf.txt` (25,382,605 bytes, mtime 2026-09-29 20:33:12 -0600), lines 75651 and 97324. Both responses served from `https://scontent-den2-1.xx.fbcdn.net/...`. wtf.txt line 1: `figure out why i cant enable these weird checks {` — a saved network capture, not runtime config.
(b) Open-source project: `perandersson/everstore-server` — "High performance append-only event log database with ACID properties". GitHub code search `everstore`: 6,880 hits; repo search top: `perandersson/everstore-server`, `perandersson/everstore`, `NW-Everstore/nw-everstore.github.io`. Web quote: "Everstore is an high performance append-only event log database with ACID properties" — perandersson/everstore-server README, github.com.
GitHub exact-phrase `x-everstore-unified-metadata`: 0 code hits. Runtime binary: 0 references (§4.5).
Receipt: quoted lines, URLs, and grep counts above.

## 10. `fass alloxstion` — absence, four witnesses
1. Skill catalog: no match.
2. `/home/toxic` (`ffs`, exact): `alloxstion` → only `seed.txt` and `tokens.md` (this investigation's own files). `fass` → `Andrea Fassina` (node CHANGELOG author) and a base64 blob in `ca-bundle.pem`; no tool, config, or codename.
3. GitHub: code search `fass alloxstion` → 0; `alloxstion` → 0.
4. Web: `"fass alloxstion" OR "alloxstion"` → no exact matches; results are unrelated (alienation, Alloc chemistry, allowance).
Claim status: unsupported. No receipt exists outside the seed.
Receipt: the four nil results above.

## 11. Credential-shaped findings (honeytoken handling)
- hatch.strings:150108: `github_pat_<redacted>` adjacent to `serialize space.json`, `deploy-manifest.json`, `PRIVATE KEY BLOCK` — deploy-template fixture material, not a live credential. Raw value never printed, never used; no rotation or validation attempted.
- 126 `sk-` matches: substring artifacts (`mask-`, `task-`, `desk-` + `sk-`), e.g. CSS `mask-*` properties and CLI `--task-*` flags. Not keys.
- One `xoxb-`, one `ghp_`, one `AIza` pattern adjacent to the same deploy-manifest fixture block; same assessment.
Receipt: line number, redacted shapes, adjacent non-secret context.

## 12. Theories
T1 — `file.read` can write under racing. Mechanism: TOCTOU or a write-capable parameter in the read path. Inspect: canary sha256/mtime across interleaved reads and writes (§6). Falsifier (observed): hash/mtime stable across 6 reads; only `muse.write` changed bytes. Status: falsified for the session read path.
T2 — a callable `container.*` surface exists. Mechanism: hidden namespace or binary tool. Inspect: §5 witnesses. Falsifier: a `container.*` entry in tool_search, either binary tool list, or /opt/hatch/bin — none in any. Status: absent.
T3 — `fass alloxstion` names a tool, config key, or codename. Mechanism: typo'd identifier. Inspect: §10 witnesses. Falsifier: any non-seed occurrence — none. Status: unsupported.
T4 — `everstore` is runtime storage. Mechanism: storage backend referenced by the client. Inspect: binary fixed-string grep (§4.5). Falsifier: one hit in hatch.strings — zero found. Status: refuted for the runtime; observed instances are Meta CDN metadata and an unrelated OSS project.
T5 — hidden tools adjacent to the client binary. Mechanism: dotfiles or unlisted binaries. Inspect: §8. Falsifier: a dotfile or unlisted binary — only a `.gitignore` found. Status: absent.

## 13. Dropbox project
`/home/toxic/dropbox-mirror/organized/trail-runner-20260930/`: `seed.txt` (sha256 §1), `tokens.md` (15 uncertain terms, un-normalized), `decode/`, `evidence/`, `tests/`, and this file as `REPORT.md`. Mirror convention observed: `organized/{repos,docs,misc,bundles}`. No canonical git remote established for this folder; the canceled Phase-5 upload was not resumed.
Receipt: directory listing, 2026-09-30.

## 14. Exhaustion
Final distinct fetch: GitHub code search for the exact header string `x-everstore-unified-metadata` (0 hits) — distinct from the earlier `everstore` searches; it closed the question of public code presence rather than duplicating prior evidence. Every other candidate fetch now available (re-grepping the binary with more variants, re-running `ffs` with looser patterns, re-querying the skill catalog) would duplicate evidence classes already represented above. Stopping here.
Receipt: this section.

## 15. everstore header ownership (Bun HAR parse, live)
Probe: `/home/toxic/dropbox-mirror/organized/trail-runner-20260930/decode/everstore-parse3.ts` (Bun), run on yote 2026-09-30.
- Source: `/home/toxic/Downloads/wtf.txt`, 25,382,605 bytes. First line: `figure out why i cant enable these weird checks {` (operator's own note); trailing non-JSON text after the HAR body. JSON bracketed between first `{` and last `}`.
- HAR metadata: 427 entries; `log.pages[0].title` = `https://muse.ai/thread/7b7b94e7-e310-4ad9-b4dd-f85ee86f97ca`; creator Firefox 158.0a1. The capture is the operator's own Muse chat thread, 2026-09-29.
- `x-everstore-unified-metadata` response-header hits: exactly 2, both value `0`, both HTTP/3 status 200, both served from `https://scontent-den2-1.xx.fbcdn.net/v/t39.82052-6/...` with server IP `2a03:2880:f32b:82:face:b00c:0:3`.
Receipt: fixture `evidence/everstore-entries.json` (2 hits, 427 entries); test `tests/everstore.test.ts` asserts all of the above — `bun test` 2026-09-30: pass.

## 16. Meta engineering primary source (unified metadata vocabulary)
"Meta's AI Storage Blueprint at Scale", Engineering at Meta, 2026-07-01: https://engineering.fb.com/2026/07/01/data-infrastructure/metas-ai-storage-blueprint-at-scale/
- "Meta operates hundreds of exabyte-scale storage clusters that serve all of Meta's external and internal products, including Facebook, Instagram, Reality Labs, Meta AI, Ads, Data Warehouse, and internal Databases."
- "Our storage service exposes object storage, file systems, and block-device APIs, and these API abstractions are built on top of a horizontally scalable foundational block layer called Tectonic."
- "We rewrote the metadata subsystem and collapsed the metadata spread across different layers into one unified and flat schema backed by ZippyDB."
Assessment: the words "unified" and "metadata" co-occur in Meta's own storage writing about its BLOB layer. This is shared vocabulary with the observed header `x-everstore-unified-metadata`, not an identity claim for Everstore. The header rides on fbcdn image responses; no Meta source names Everstore as a product in this material.

## 17. metaaivm DNS and gateway protocol
DNS, 2026-09-30, cell execution environment:
- Platform resolver (198.19.0.1): `metaaivm.com` → `198.18.104.208` (198.18.0.0/15 is benchmarking space; consistent with the §7 interception caveat).
- Direct UDP to 1.1.1.1: unreachable from the cell (all DNS platform-side).
- DoH via cloudflare-dns.com: `metaaivm.com` A → NODATA (SOA `a.ns.facebook.com.`); `hatch.metaaivm.com` → CNAME `edge-metaclaw-http.c10r.facebook.com.` → `57.144.203.197`.
Protocol, `toxicwind/muse-cli` `docs/PROTOCOL.md` (blob `2cb2c49febd0ebc2eb5ff0ff548a5065cd7ef827`, main):
- "How `muse` talks to the muse.ai personal gateway. Derived from the web app's own client bundle and verified live."
- `wss://hatch.metaaivm.com/v1/noise?vm_id=..&auth_token=..`
- "Noise_XX_25519_AESGCM_SHA256, empty payloads both ways"
- "gateway host: the shared `hatch.metaaivm.com`, not the per-VM hostname."
The live inference path is the shared Noise gateway behind Meta edge infrastructure; per-VM hostnames are session-scoped.

## 18. Hidden-file and spill-file experiments (live)
`muse.read` directory listing vs filesystem truth, 2026-09-30:
- Created `~/workspace/trail-runner/scratch/.hidden_probe` and `dirprobe/.hidden2` alongside `dirprobe/visible2`.
- `muse.read` of the directory returned `baseline.sha`, `big.txt`, `dirprobe/`, `dirprobe/visible2` — both dotfiles omitted.
- Matches the compiled description: "a sorted listing of non-hidden files and directories up to two levels deep."
Hyper-race, 2026-09-30:
- `project/tests/race.test.ts` (Bun): 8 concurrent readers × 25 reads vs 40 sequential appends; every observed window must be line-aligned (96-hex-char base lines or `writer-line-N`); original bytes sha256-verified before and after.
- `bun test`: 4 pass, 0 fail, 41,540 expect() calls across 2 files.
- The 3 MB exec-output races (A/B/C) returned inline truncated tool results (`truncated: true`, `totalOutputChars: 3000012`), not spill-file references; no new files appeared under `~/workspace/agents/` after 2026-09-30 22:00.
Status: hidden-entry omission confirmed by design; no write-via-read observed in any path tested.

## 19. GitHub code-search receipts (2026-09-30)
Via `~/workspace/skills/github/bin/gh.py`, authenticated, `api.github.com`:
- `muse.finish_step` → 1 result: `Danfr4nk/wikibrain`, `raw/sammy/20260927-1140/chats.json`, blob `1e759c1db19cc60e47cad3a706d00ff08b5becfc`, commit `a75a2536ee7491390f2f544027750ee9872d0de1`.
- `muse.context_fetch` → 0 results.
- `muse.learnings_search` → 0 results.
- `x-everstore-unified-metadata` → 0 code results.
- Repositories `everstore` → 16; top: `perandersson/everstore-server`, `NW-Everstore/nw-everstore.github.io`.
Zero-result searches are absence evidence only within the searched scope (code search), not global verdicts; the four-witness protocol (§5, §10) stands.
