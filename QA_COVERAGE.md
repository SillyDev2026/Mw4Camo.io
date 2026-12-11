# QA coverage — expanded v3.2.2

Prior CI run: https://github.com/SillyDev2026/Mw4Camo.io/actions/runs/48865407735 — all three jobs passed (17 million core iterations, regression, browser). Additional 27 million iterations passed on the same production source using deterministic generated inputs. Combined total: 44 million iterations across 44 named suites. New CI job not yet verified.

## Coverage boundaries
- 2,897 game/mode/weapon catalog records tested for classification and attachment count consistency, not individual source accuracy.
- Existing browser tests exercise 320, 390, 768 and 1440px primary routes, 360px universal tracker, transactional saves, class recovery, feed recovery, mobile accessibility, import/export and drafts.
- Existing service worker tests exercise cached/offline behavior; not a million network requests.
- Main app helper extraction executes actual function bodies; no DOM simulation in these stress suites.
- Full browser exhaustive state-space coverage, live publisher availability, real-device performance, external attachment accuracy and every possible user action remain outside million-iteration claims.

## Reproduce
`node tests/stress_million.js`
`node tests/stress_expanded_loader.js`

Set `STRESS_ITERATIONS=1000` for a quick check on Unix shells.

## Advanced deterministic QA (50 additional suites)

Five phases of ten suites each, one million iterations per suite. Run `node tests/stress_advanced_loader.js 1` through phase 5. The short smoke run executed 50,000 iterations on staged code; full run is separately tracked by CI. The checks use actual production helpers, deterministic fixture sweeps and explicit mocks. The pagination boundary model is a model, not DOM rendering. Sidebar, storage, preference and mode failure tests use mocks. Cache identity/retention tests do not prove memory release, bounded eviction or heap consumption. Feed guards test rejected and truncated snapshots; actual network/service worker behavior remains covered by the existing separate regression harness. Loadout goals are source-listed constraints, not claims of measured recoil, range or meta. No fuzz testing included.

## Seeded fuzz QA — v3.2.3

Six phases at one million iterations each: backup/import, share codes, progression sequences, attachment constraints, simulated save/undo conflicts, and publisher feeds. Uses seeded xorshift32 with per-phase streams, replay details on failure and case-frequency reporting. The storage test exercises production save and undo functions with localStorage/DOM mocks; not actual browser concurrency. The seeded corpus is not exhaustive or external data verification. All 94M deterministic suites remain in CI.

## v3.3.0 quality profiling
Chromium CDP collects post-GC heap, DOM nodes, document counts, listeners and named-function execution coverage after repeated mobile/desktop navigation. Timings are runner-specific interaction/load observations, not real-user Core Web Vitals. Thresholds are coarse regression safeguards rather than proof of zero leaks. Targeted mutation checks run the real regression files against individually modified production source, with baseline and syntax guards. They are a selected mutation set, not exhaustive mutation coverage.
