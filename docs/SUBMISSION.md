# Devpost submission kit

Copy-paste material for the Kiroween 2026 Devpost form. Everything here is checked against the repo.

---

## Form fields

| Field | Value |
|---|---|
| Project name | 显影 Xianying — The Photo Studio |
| Tagline (≤ 200 chars) | A Chinese folk-horror escape room for your phone: develop a cursed negative, give a faceless 1937 bride back her face, and get out before midnight. |
| Category | **Costume Contest** |
| Bonus prizes | Best Demo (automatic). Optional: Blog Post, Social Blitz (see below) |
| GitHub repo | https://github.com/978206624/xianying |
| Working app URL | https://978206624.github.io/xianying/ (no login) |
| Demo video | *your YouTube link (public, ≤ 3:00)* |
| Built with | kiro, javascript, html5, css3, webaudio, playwright, github-pages, openai-image-api |

---

## Project description (paste into "About the project")

### Inspiration

Chinese folk horror is quiet. It has no jump-scare monsters, only a red wedding veil, a photo with a blank face, and a
clock that won't move. We wanted a small escape-room game that carries that mood on a phone screen, where the creepy
design isn't decoration: **every scare is tied to a piece of game state.**

### What it does

Lin Xiaoyue, a folklore student, goes alone to a 1930s photo studio days before it is demolished. She develops an old
negative in the darkroom, and the door shuts behind her. Before midnight she has to finish a ritual that a bride from
1937, Shen Nianci, has waited ninety years for.

- **Four chained puzzles**: the darkroom lamps, the number in the mirror, painting the bride's face back, and sending
  her home. The obvious solution to the last one is a trap. There are **two endings**, and the bad one can be rolled
  back without restarting.
- **The costume is the interface:**
  - The title develops like a photograph.
  - An opening cut-scene shows the print developing in a red tray, with a veiled bride surfacing behind the counter.
  - Every object has its own painted close-up.
  - You open things with your hands: spin the lock wheels, push the chest lid, drag a key into a padlock and swipe to
    turn it, pull out a loose brick. The room art then changes to match.
  - The lobby darkens and the lamps stutter more as the clock nears midnight.
  - No soundtrack, only the room. Wind, a stuck clock, creaks and the darkroom hum grow denser toward midnight, a
    heartbeat comes in at 11:45, and the room goes silent a second before each scare. Key horror and physical cues use
    royalty-free samples with live WebAudio synthesis and automatic fallback.
  - Nine one-time scares: a face at the window, a figure behind the mirror's dust, a bride reflected in your dead phone,
    the clock spinning backwards, someone knocking at the door.
  - The bride is veiled until the moment you paint her face back.
- **Mobile-first, static, offline**: one HTML page, about 4,500 lines of HTML/CSS/JS, no runtime dependencies, no backend.

### How we built it

Built entirely in **Kiro**, mostly **Kiro Web in Vibe mode**:

- **Spec-driven start**: `.kiro/specs/xianying/` (requirements → design → tasks T1–T6) built the playable skeleton and
  four puzzles. The spec fixed a key rule: game state changes synchronously and presentation comes after. That rule let
  six later PRs of animation work land without breaking the headless playthrough test.
- **Steering**: originality rules (no existing game names in prompts, no third-party visual assets, no text painted into
  images), a static/offline tech constraint, and module boundaries.
- **Agent hooks** (`.kiro/hooks/`): a smoke test after every code save, prompt-doc regeneration after manifest edits,
  a pre-commit secret scan that blocks any commit containing an API key, and a stop-hook guarding story and puzzle text.
- **Sub-agents**: context-gatherer mapped the dialogue, hotspot and test code before each big change.
- **MCP / Powers**: Kiro drove Playwright to *play* the game in a real browser at 390×844 and 1280×720. It dragged the
  lock wheels, the lid, the key and the brick, and screenshotted every frame. GitHub CLI handled branches, PRs and
  Pages deploys.
- **An art pipeline Kiro wrote for itself**: `tools/art-manifest.mjs` describes 59 images, and its scene layouts share
  coordinates with the game's hotspots. Before/after images (the repaired face, portrait expressions, opened chest,
  scene patches) are `/images/edits` of the originals so they line up exactly.

Full write-up: [KIRO.md](https://github.com/978206624/xianying/blob/main/KIRO.md)

### Challenges

- **The image API ignored `size`**, and one ending came back landscape. The pipeline now restates the aspect ratio in
  every portrait prompt.
- **Hotspots had to match painted objects.** Each candidate was reviewed with live hotspot boxes drawn on top, and the
  darkroom lamps were located by pixel analysis.
- **The browser's native image drag** silently cancelled our pointer drags after a few pixels. Only the real-browser
  runs caught it.
- **A plot hole the art exposed**: the "faceless" bride was shown with a face before the face puzzle. We fixed it with
  a veiled portrait variant everywhere before that moment.

### Accomplishments we're proud of

- The hands-on parts (lid, drawer front, brick) are polygons cut from the closed close-up, with the opened close-up
  underneath. No extra art was needed and the seams are exact.
- Six PRs of UI and animation, and the headless full-playthrough test never had to change.

### What we learned

Spec mode and vibe mode answer different questions. The spec kept the puzzle chain from drifting. Vibe mode was right
for art direction, where you only know what you want after you see it.

### What's next

An English text mode (the game is Chinese-only today) and a second floor. The upstairs window on
the title screen already has someone in it.

---

## Judge notes (private field, if offered)

- Game text is Chinese. A full English walkthrough is in the README under "English walkthrough".
- Fastest path: lamps 死 → 生 → 归; chest code **1107**; paint lips → brows → eyes; write **沈念慈**, then hang the
  photo in the empty frame. Don't burn it unless you want the bad ending (it can be rolled back).
- Sound is on by default; headphones recommended (🔊 at the top right turns it off).

---

## Demo video script (≤ 3:00)

Record on a phone, or desktop Chrome DevTools at 390×844, with sound **on**. The game has no music, so the recording
contains no copyrighted audio. Add English subtitles (lines in quotes below). Upload to YouTube as **Public**.

| Time | On screen | Subtitle / voice-over |
|---|---|---|
| 0:00–0:10 | Title screen developing; the bride flickers in the upstairs window | "Xianying — a Chinese folk-horror escape room, built with Kiro." |
| 0:10–0:25 | Tap to start → phone messages → typewriter intro (tap to skip) | "A folklore student is sent to an old photo studio. The keeper's last text: don't burn anything tonight. Hang it back." |
| 0:25–0:40 | Cut-scene: push-in, print develops, veiled bride, door slams | "She develops a negative. The print shows this room, and a bride behind the counter. The door shuts." |
| 0:40–0:55 | Lobby; tap the family photo and the clock to show close-ups; pick up the handkerchief (fly-in) | "Every object has its own painted close-up. Items fly into your bag." |
| 0:55–1:15 | Darkroom: price-list clue, light 死 → 生 → 归, pull the brick out by hand | "Puzzle one: three red lamps. Then you pull the loose brick out with your finger." |
| 1:15–1:40 | Wipe the mirror (fan shows 冬月初七); spin the lock wheels to 1107; push the lid open | "The bride's fan gives a date. Spin the brass wheels, and push the lid open yourself." |
| 1:40–1:55 | Drag the key into the padlock, swipe to turn, pull the drawer | "Drag the key in, turn it, pull the drawer. The room changes to match." |
| 1:55–2:15 | Two scares: the phone reflection and the window face (set up beforehand); the lobby darker at 11:30 | "It gets darker as midnight comes. And it notices when you look away." |
| 2:15–2:35 | Paint the face (lips → brows → eyes); the bride's face appears for the first time | "She has no face until you give her one." |
| 2:35–2:50 | Write 沈念慈, hang the photo; dawn ending | "Don't burn it. Remember her name, and hang it back." |
| 2:50–3:00 | Quick cut: `.kiro/` folder, hooks, KIRO.md, the GitHub Pages URL | "Specs, steering, hooks, sub-agents and Playwright, all in Kiro. Play it at 978206624.github.io/xianying." |

Tips: to reach the scares quickly, play once to 11:30 before recording, or record in two takes. Keep the video under
3:00; judges are not required to watch past it.

---

## Optional bonus prizes

### Social Blitz: post must start with the hashtag

> #KiroweenHackathon26 I built a Chinese folk-horror escape room for phones with @kirodotdev. My favourite part: Kiro
> drove a real browser to *play* my game, dragging the lock wheels, the chest lid and the key, and caught a drag bug I'd
> never have found. Play: https://978206624.github.io/xianying/

### Blog Post: outline (must say it was written for Kiroween 2026)

1. *"I wrote this for the Kiroween 2026 hackathon."* What 显影 is, plus screenshots.
2. Spec first, vibe second: why the "state is synchronous" rule made six UI PRs safe.
3. An art pipeline whose layout coordinates *are* the hotspot coordinates.
4. Cutting interactive parts out of a single painting.
5. Hooks I should have written on day one.
6. Links: play URL, repo, KIRO.md.
