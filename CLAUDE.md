# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A semantic classification of RxJS operators. Each of the 111 operators is assigned a "semantic fingerprint": a set of coordinates from a fixed 12-dimension legend describing what the operator must coordinate during execution:

1 transform · 2 select · 3 remember · 4 combine · 5 group · 6 schedule · 7 order · 8 repeat · 9 recover · 10 terminate · 11 share · 12 manage execution lifecycle

The `src/` app is still the untouched Vite vanilla-ts starter template; the actual work so far lives in the data files at the repo root.

## Commands

- `npm run dev` — Vite dev server (the starter app)
- `npm run build` — runs `tsc` first (type errors fail the build), then `vite build`
- `npm run preview` — preview the production build
- `npm run docs:dev` / `npm run docs:build` / `npm run docs:preview` — VitePress operator documentation site; dev and build regenerate pages first
- `npm run docs:generate` — regenerate docs pages only (`scripts/generate-docs.mjs`)

`vitest` is listed in dependencies but not yet wired up: there is no test script and no test files.

## VitePress docs site

`docs/` is a VitePress site generated from `rxjs-operator-behaviors.md` by `scripts/generate-docs.mjs`. Everything except `docs/.vitepress/` is generated output (gitignored) — never edit `docs/index.md` or `docs/operators/*` by hand; change the source data or the generator and rerun `npm run docs:generate`.

The generator also enforces the consistency invariants below: it fails if behaviors.md and operator-profiles.json disagree on operator names or coordinates, if a coordinate is missing from the legend, or if an operator has no category in its category map (official RxJS docs categories, hard-coded in the script).

Config is `docs/.vitepress/config.mts` (must stay `.mts`, not `.ts`); the sidebar is generated to `docs/.vitepress/sidebar.generated.json`. Theme brand color is the RxJS magenta (Material Pink 700, `#C2185B`) in `docs/.vitepress/theme/custom.css`.

## Data pipeline and file relationships

The data files form a derivation chain; edits must propagate down the chain to keep them consistent:

1. `RxJS-Operator-Semantic-Fingerprint-Matrix-Compact.xlsx` — the source-of-truth operator/coordinate matrix.
2. `rxjs-operator-coordinate-arrays.txt` — plain-text extract: one `operator: [coordinates]` line per operator.
3. `operator-profiles.json` — one entry per operator with its `coordinates` array plus an `actions` map giving an operator-specific phrasing for each coordinate (e.g. for `switchMap`, coordinate 2 becomes "select only the newest process").
4. `rxjs-operator-behaviors.md` — generated human-readable output: legend, then one section per operator translating its fingerprint into behavior bullets.
5. `docs/` — VitePress site generated from (4) by `scripts/generate-docs.mjs` (see below).

`operator-profiles.json-old` is an earlier 5-operator sample kept for reference of the intended shape.

`generate-operator-semantics.md` sketches the intended workflow: a generator script (not yet written) that validates every profile and produces the behaviors markdown, checking that every operator and every coordinate has a textual action.

## Consistency invariants

- All three derived files must cover the same 111 operators, in the same order.
- Coordinates in `operator-profiles.json` must match `rxjs-operator-coordinate-arrays.txt`, and every coordinate in an operator's array must have a corresponding key in its `actions` map.
- `tap` legitimately has an empty fingerprint (`[]`) — don't "fix" it.
- Action phrasings are operator-specific renderings of the generic coordinate meaning, not free text: keep them consistent with the legend dimension they instantiate.
