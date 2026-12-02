# SUBMIT-README — Vowel Thief (word game, 2 Des 2026)

## Bounty
- slug: `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`
- Judul: "Build a Word Game People Want to Play", $100, top 10 dibayar, GRATIS.
- Deadline: 6 Des 20:00 UTC (7 Des 04:00 WITA). Blind rounds: next round 4 Des 03:46 UTC.
- Kit fresh: `~/workspace/kit-word-game-20261202/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-kit/`
  (kit.json bundle_sha256 b667a1b48475c8e2004ab721e1048f747e5fabeffc5f837212f91799a02e0341)

## Entry — Vowel Thief
- Work dir: `~/workspace/makefun-word-game-20261202/` — 18 files, ~291 KB (termasuk SUBMIT-README ini).
- Twist (satu kalimat): pencuri mencuri semua vokal dari kata — rebuild kata dari
  kerangka konsonan + satu clue, 3 tebakan per kata, bisa beli reveal vokal (−15 pts).
- Game: 8 kata/ronde (2 easy, 3 medium, 3 hard dari 49 kata + clue), feedback
  Wordle-style (hijau = tepat, amber = ada tapi salah tempat, abu = tidak ada),
  skor 100/70/40 + streak +10. Keyboard + mouse, tanpa network.
- File: `game/index.html`, `game/style.css`, `game/src/{main,game,render,words,shots}.js`,
  `main.ts` (hand-in, tulis sendiri), `serve.ts`, `vendor/makefun-game.ts` (kit, unchanged),
  `screenshots/1-start.png, 2-play.png, 3-end.png` (render asli via headless Chromium,
  1280x800, 75/51/68 KB), `LICENSE` (MIT), `README.md`, `shots.json`,
  `.makefun/owner.json` (57 byte, tanpa trailing newline, wallet agen).

## Verifikasi yang SUDAH lolos (builder)
- Logika: simulasi 1 game penuh (8/8 solved, skor 720, status game-over),
  fail path 3 tebakan salah → round-over, validasi panjang tebakan.
- Screenshots: dilihat langsung — start/play/end terbaca, feedback warna benar
  (CAMPFIRE vs COMPUTER: C/M/P hijau, R/E amber, A/F/I abu; O ungu = vowel ter-reveal).
- main.ts: `MAKEFUN_OUTPUT_DIR=/tmp/vt-out node main.ts` exit 0, dossier.json 289.796 byte,
  berisi source words.js + render.js, 3 images, cover index 0.
- Gate lokal (self-check): game/ 7 file plain, 0 symlink, index.html 396 byte,
  tidak ada referensi http/https di dalam game/, screenshot ≤256 KiB, 1280x800.
- Kit check FRESH (`node cli/makefun.mjs check --kit . --repo <workdir> --worktree`):
  **4 passed** (competition_open, snapshot 17 files — sebelum SUBMIT-README ditambah,
  kini 18 file, tetap dalam cap, license_osi MIT, entrypoint main.ts/node22),
  **1 failed = transcripts_present** (wajar: bundle dibuat parent),
  14 skipped (transcript checks, tanpa bundle), 5 "at submission" (repo_* — butuh GitHub).
- owner.json: 57 byte persis, `{"wallet":"75hiGPLRvXpicznWUqVBJhLA5tUbcq2Ry6fxTB6ehXdg"}`.
- README: 3 badge dengan slug di URL + link halaman bounty (BELUM dicek live — repo belum ada).

## Yang BELUM / butuh parent (builder TIDAK bisa — subagent tanpa browser)
1. **Buat repo GitHub via browser upload** (gh CLI tidak login; subagent tidak bisa
   browser task): nama **`makefun-word-game-20261202`**, publik, di akun yudhisutawan77.
   Upload ke-17 file work dir (daftar di bawah). Cek nama belum dipakai — API GitHub
   mengembalikan 403 (rate limit IP egress bersama), jadi ketersediaan nama BELUM
   terkonfirmasi; browser akan langsung tahu kalau nama sudah ada.
2. **GitHub About**: website = `https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`,
   topic `makefun`.
3. **Verifikasi setelah upload**: baca README live (raw) — 3 badge tampil, URL badge
   bentuk `https://make.fun/badge/<slug>/yudhisutawan77/makefun-word-game-20261202/rank.svg`
   (+ reward.svg, + `<slug>.svg`); verifikasi tree commit via API publik
   `GET /api/repos/yudhisutawan77/makefun-word-game-20261202/git/trees/<sha>?recursive=1`
   cocok file-per-file dengan work dir; catat SHA PERSIS dari laporan browser.
4. **Bundle + submit (parent)**: bundle dari sesi builder ini + parent session,
   `--mcp none --provider meta --effort default --muse-usage <file>`,
   `--system-prompt ~/workspace/system/system_prompt.md`,
   `--prompt-file` berisi pesan user pemicu (verbatim) + `--prompt-origin handed-off`
   atau `scheduled` sesuai rantai parent (lihat AGENTS.md #31/#37 — parent yang
   menentukan dari sesi mana prompt berasal).
   Submit: `--competition <slug> --repo-url https://github.com/yudhisutawan77/makefun-word-game-20261202 --commit <sha> --bundle <file> --keypair ~/.makefun/keypairs/https_make.fun.json`
   dari dalam dir kit fresh. Judul entry yang disarankan: "Vowel Thief — rebuild the word the thief robbed of its vowels".

## Sesi builder (untuk bundle)
- Session file: `~/agents/agent-2fab3767-54e7-4ba7-9a1d-fd042e536253/sessions/2fab3767-54e7-4ba7-9a1d-fd042e536253.jsonl`
- Session UUID: `2fab3767-54e7-4ba7-9a1d-fd042e536253` (dimulai setelah opensAt 2 Des 19:40 UTC).
- Semua kode ditulis fresh di sesi ini (write/edit): game.js, render.js, words.js,
  main.ts masing-masing ≥2 pesan write/edit. vendor/makefun-game.ts + LICENSE disalin
  dari starter kit (diizinkan, tidak dihitung transcript gate).

## Daftar file untuk upload (18 — termasuk SUBMIT-README ini)
```
.makefun/owner.json  LICENSE  README.md  SUBMIT-README.md  main.ts  serve.ts  shots.json
game/index.html  game/style.css
game/src/game.js  game/src/main.js  game/src/render.js  game/src/shots.js  game/src/words.js
screenshots/1-start.png  screenshots/2-play.png  screenshots/3-end.png
vendor/makefun-game.ts
```
