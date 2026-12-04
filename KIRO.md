# How we used Kiro / Kiro 使用说明

《显影 Xianying》 is a mobile-first Chinese folk-horror escape-room game built for **Kiroween 2026 · Costume Contest**.
Every line of game code, every tool script and every image in `assets/` was produced through Kiro during the contest
period (first commit: 2026-12-03). This document explains *how*, so the `.kiro/` folder and the git history can be read
as evidence.

- Live build: https://978206624.github.io/xianying/
- Repo stats at submission: 6 merged PRs, ~4,500 lines of HTML/CSS/JS, 59 generated images, 0 runtime dependencies.

---

## 1. Which Kiro

**Kiro Web, Vibe mode**, for almost all of the work after the first playable version. Kiro Web runs in a cloud sandbox
with `git`, `gh`, Node and a browser. That let one agent session:

- clone the repo, branch, commit, push, open PRs and update PR descriptions through the GitHub REST API;
- call an external image-generation API from a Node script (key kept in an environment variable only);
- drive a real headless browser to play the game and take screenshots at 390×844 and 1280×720;
- publish to GitHub Pages and verify the live site.

The game itself has no backend and never calls an API. It is plain static HTML/CSS/JS.

## 2. Spec-driven development — `.kiro/specs/xianying/`

The first version was built from a spec: `requirements.md` → `design.md` → `tasks.md`.

- **Requirements** fixed the hard rules: four chained puzzles, two endings, one commit per task, story and puzzle
  answers taken verbatim from `STORY_DESIGN.md`.
- **Tasks T1–T6** (skeleton → four puzzles → acceptance) map one-to-one to the early commits. Each puzzle task ends with
  its own test step (for example *T2.7: correct order clears, wrong order resets, alcove items land in the bag*).
- The spec's **"state changes synchronously"** decision paid off later. Every polish pass (cut-scenes, close-ups,
  hands-on opening) was written as *presentation only*: state still changes exactly where the spec put it, and
  animation runs afterwards. The headless smoke test drives the game by calling functions directly, so it kept
  passing untouched through six PRs of UI work.

**Spec vs vibe.** We used both. The spec gave the puzzle chain a structure that could not drift. Vibe mode was better for
art direction, where the answer is only known after looking at the result ("the opening has no transition", "we never
see the heroine's face", "opening a box should be hands-on"). Each of those requests became one focused PR with
screenshots.

## 3. Steering — `.kiro/steering/`

- `product.md`: originality rules. No existing game names in prompts, no third-party assets, and text never painted
  into images (the 「生/死/归」 glyphs on the lamps and the price list are overlaid in CSS, because image models misspell Chinese).
- `tech.md`: static site only, no build step, no runtime dependencies, works offline, 44 px touch targets,
  `prefers-reduced-motion` respected.
- `structure.md`: where each module lives, so new work lands in the right file (for example `js/fx.js` for
  presentation and `js/eggs.js` for scares, never inside puzzle logic).

The rule that mattered most was **"never change story text or puzzle answers."** Every UI request was checked against
it, and new on-screen text was listed explicitly in each PR description.

## 4. Agent hooks — `.kiro/hooks/`

These four hooks automate the checks we were doing by hand in every session.

| Hook | Trigger | What it does |
|---|---|---|
| `smoke-on-save.json` | `PostFileSave` on `js/*.js`, `test/*.js` | Runs `tools/hooks/check.sh`: `node --check` on every script, then the full headless playthrough `node test/smoke.js` |
| `art-doc-sync.json` | `PostFileSave` on `tools/art-manifest.mjs` | Rebuilds `docs/ART_PROMPTS.md` from the manifest, which is the single source of truth for all prompts |
| `no-secrets.json` | `PreToolUse` on shell commands | Before any `git commit` / `git push`, `tools/hooks/secret-scan.sh` scans the repo and staged diff for key-shaped strings and **blocks the command** (exit 2) |
| `review-ui-change.json` | `Stop` | Before the agent ends a turn: confirm no story or puzzle change, confirm state is still synchronous, list any new on-screen text |

The secret-scan hook was tested by staging a fake key. The commit was blocked and the key was masked in the output.

## 5. Sub-agents

Before changing code it hadn't read, the main agent dispatched Kiro's **context-gatherer** sub-agent. For example,
before the immersion pass it mapped the intro flow, the dialogue API and every portrait call site, every hotspot and
its feedback type, and, most importantly, which smoke-test assertions are synchronous. That map is why none of the
later animation work broke the tests.

## 6. MCP / Powers

- **Playwright (MCP power)**: the agent played the game in a real browser. It skipped the intro, tapped hotspots,
  dragged the lock wheels, pushed the chest lid, dragged the key into the padlock, swiped to turn it, pulled the brick,
  and screenshotted every frame. These runs caught bugs a unit test never would:
  - the browser's native image-drag cancelling pointer drags after a few pixels;
  - a hint label covering the padlock;
  - the drawer close-up still showing a padlock after the drawer had been opened;
  - stale cached JS on GitHub Pages right after a deploy.
- **GitHub CLI power**: branches, PRs, merges, Pages build status.

## 7. An art pipeline Kiro built for itself

`tools/art-manifest.mjs` describes all 59 images: prompt, size, transparency, and for scenes the **layout coordinates
that match the hotspot coordinates in `js/scene.js`**. `tools/gen-art.mjs` calls the API, saves candidates, and `--pick`
converts the chosen one to WebP. Several problems came up along the way, and each was solved in the pipeline rather
than by hand:

- **The API ignored `size`.** One ending came back landscape. The manifest now restates "tall 9:16" in every portrait prompt.
- **Before/after images must line up.** The repaired bride photo, the portrait expressions, the opened chest and the
  scene patches are all `/images/edits` of the original (`--from`, `base`, `crop`), so face, framing and lighting stay identical.
- **Hotspots must match the art.** Each scene candidate was reviewed with the live hotspot boxes drawn on top. The
  three darkroom lamps were located by pixel analysis, so the overlaid 「生/死/归」 sits on the painted plaques.
- **Hands-on parts without new art.** The chest lid, drawer front and brick are polygons cut from the closed close-up.
  The base image gets the same hole and the opened close-up sits underneath, so the seams are exact.

## 8. Testing

- `test/smoke.js` + `test/driver.js`: a headless full playthrough in a Node `vm` with a fake DOM. It covers every
  puzzle, wrong answers, both bad endings, repeated rollback, the name-choice trap and the true ending.
- Browser runs with Playwright for everything visual (see §6).
- We did **not** use property-based testing. The game's logic is a short fixed sequence, and an exhaustive scripted
  playthrough covered it better.

## 9. What we'd do differently

- Add the hooks on day one instead of codifying them at the end.
- Plan for two languages from the start. The English mode came last: every on-screen string was wrapped in `T('中文')`
  (a tokenizer did the wrapping), 300 strings were translated, and the smoke test now runs twice, once per language,
  failing if any message in the English run still contains Chinese.
