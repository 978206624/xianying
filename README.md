# 《显影》 Xianying — 时光照相馆

**A Chinese folk-horror escape-room game for your phone.** Built with Kiro for **Kiroween 2026 · Costume Contest**.

### ▶ Play now: **https://978206624.github.io/xianying/**

Phone, portrait, **headphones on**. Desktop works too. About 15–20 minutes. **Fully playable in English and Chinese**:
the language follows your browser, and ⚙ at the top right switches language or turns sound off. Walkthrough
[below](#english-walkthrough).

<p>
<img src="docs/screenshots/01-title.jpg" width="160" alt="Title screen">
<img src="docs/screenshots/02-develop.jpg" width="160" alt="The print develops; a veiled bride behind the counter">
<img src="docs/screenshots/03-lobby-lin.jpg" width="160" alt="Lin Xiaoyue in the lobby">
<img src="docs/screenshots/04-darkroom.jpg" width="160" alt="Darkroom with three red lamps">
<img src="docs/screenshots/05-push-lid.jpg" width="160" alt="Push the chest lid open">
</p>
<p>
<img src="docs/screenshots/06-key.jpg" width="160" alt="Drag the key into the padlock">
<img src="docs/screenshots/07-phone-reflection.jpg" width="160" alt="A bride reflected in the dead phone">
<img src="docs/screenshots/08-veiled-bride.jpg" width="160" alt="The veiled bride speaks through the mirror">
<img src="docs/screenshots/09-true-ending.jpg" width="160" alt="True ending at dawn">
</p>

## The story

December 2026, Friday, 11 p.m. Folklore student **Lin Xiaoyue** goes alone to an old photo studio that is about to be
demolished. The keeper left her the key and one strange text: *"Don't burn anything tonight. Hang it back."*
She develops an old negative in the darkroom. The print shows this lobby, the clock at eleven, and a bride standing
behind the counter. The door shuts behind her.

Before midnight she has to finish a ritual a bride from 1937 has waited ninety years for. That bride is
**Shen Nianci**, and her face is missing from her own wedding photo.

## What makes it a costume

The spooky design *is* the interface. Every scare is attached to a real piece of game state:

- **Title screen that develops like a photograph.** The brush-lettered 「显影」 fades in from over-exposed white to ink,
  with a red double exposure. The bride appears in the upstairs window every eleven seconds.
- **Opening cut-scene.** Push in on the shopfront → the print develops in a red-lit tray and a veiled bride surfaces
  behind the counter → the door slams and the screen jolts.
- **Every object has its own painted close-up** (20 of them) with the investigation line underneath.
- **Open things with your hands.** Spin the brass wheels of the combination lock, push the chest lid up, drag the key
  into the padlock and swipe to turn it, pull the drawer, drag the loose brick out of the wall. After you open
  something, the room art changes to match.
- **Fear rises with the clock.** Each solved puzzle moves the clock 15 minutes. The lobby gets darker and the lamps
  stutter more often. At 11:30 the lights die twice.
- **Sound instead of a soundtrack.** No music, only the room: wind, a stuck clock that ticks and catches, distant
  creaks, the darkroom's lamp hum. It gets denser toward midnight and a heartbeat comes in at 11:45. A second before
  each scare, the whole room goes silent. Every action has its own sound, all synthesized live with no audio files.
- **Nine one-time scares.** A face surfaces between the window bars; a figure flits behind the mirror's dust; the dead
  phone screen reflects a bride standing behind you; after you restore her face she is suddenly *in* the family photo;
  the clock hands spin backwards; idle too long and someone knocks on the front door.
- **Bilingual without losing the culture.** Every line is in English, but the in-world characters stay: the lamps
  read 死 / 生 / 归 with *Death / Life / Return* beneath, the fan shows 冬月初七 with its meaning, and the three
  names you can write are shown in hanzi with pinyin.
- **The bride has no face until you give her one.** Every glimpse of Shen before the face puzzle is veiled. The first
  time you see her face is the moment you paint it back.

## Puzzles

Four chained puzzles. Each one moves the clock 15 minutes toward midnight.

1. **Darkroom lamps.** Light the three lamps 生 / 死 / 归 in the right order.
2. **Number in the mirror.** Wipe the mirror and read the date on the bride's fan, then open the four-wheel lock.
3. **Give her back her face.** Paint lips, brows and eyes onto the blank bride photo in the order the makeup scroll gives.
4. **Send her home.** The obvious move is to burn the photo. That is the trap.

Two endings. The bad ending (*Substitute*) can be rolled back without restarting. The true ending (*Remembered*) has
an epilogue twist.

## English walkthrough

<details><summary>Spoilers: full solution</summary>

1. Lobby: the **price list** (tap twice) and the darkroom **torn page** both say *"Death first, then life, then you
   may return."* In the darkroom, light **死 (centre) → 生 (left) → 归 (right)**. Then pull the loose brick: you get
   the **wedding negative** and a note, *"I lost my face. Help me find it."* Put the negative in the **developing tray**.
2. Take the **handkerchief** from the half-open counter drawer and use it on the **dressing mirror**. The bride's fan
   reads 冬月初七, the 7th day of the 11th lunar month. Open the chest with **1107**. Inside: diary, rouge, brush,
   brass key. The key opens the **small drawer**, which holds a genealogy page with her name struck out.
3. With rouge and brush in the bag, tap the **photo stand** in the darkroom. The makeup scroll says *"vermilion first,
   distant mountains next, autumn water last"*, so paint **lips → brows → eyes**.
4. Don't burn it. Select the **brush** and then the **photo** to write a name on the back. Choose **沈念慈**
   (her own name). 林晓月 (your name) and 陆沈氏 (her married name) are traps. Then hang the photo in the **empty
   frame** on the right wall.

</details>

## Run it locally

No build step, no dependencies, no backend. It works offline.

```bash
python3 -m http.server 8000     # open http://localhost:8000
node test/smoke.js              # headless full playthrough: every puzzle, both bad endings, rollback, true ending
```

## Built with Kiro

The whole game (code, tools and art pipeline) was built in Kiro during the contest. See **[KIRO.md](KIRO.md)**:
spec-driven start (`.kiro/specs/`), steering rules (`.kiro/steering/`), agent hooks (`.kiro/hooks/`), sub-agents,
Playwright via MCP, and an image pipeline Kiro wrote for itself.

```
index.html            single entry point
css/style.css         all styles
js/i18n.js            English/Chinese: T('中文') lookup, static-page translation, glosses
js/state.js           state, message bar, dialogue, snapshot/rollback
js/scene.js           lobby and darkroom hotspots
js/items.js           items and inventory
js/puzzles.js         the four puzzles
js/notebook.js        clue book and hints
js/endings.js         endings and epilogue
js/fx.js              cut-scene, item peek, pickup fly-in, close-ups, opening animation, scene patches
js/interact.js        hands-on opening: lock wheels, lid, key, drawer, brick
js/eggs.js            rising tension and the nine scares
js/audio.js           synthesized SFX + ambience that escalates toward midnight (on by default)
js/art.js             optional-art probing
assets/               scenes, portraits, close-ups, items, UI textures, scene patches, font
tools/                art manifest + generator (dev only), hook scripts
test/                 headless smoke test
STORY_DESIGN.md       story, dialogue and puzzle answers (single source of truth)
.kiro/                specs / steering / hooks
```

## Credits and assets

- **Story, dialogue, puzzles:** original. A tribute to the Chinese folk-horror puzzle genre; no characters, story or
  assets from any existing game.
- **Art:** all 59 images in `assets/` (scenes, portraits and expression variants, close-ups, opened and empty states,
  items, textures, scene patches) were AI-generated during the contest period with an OpenAI-compatible image model,
  selected and placed by the team. Prompts are in [`docs/ART_PROMPTS.md`](docs/ART_PROMPTS.md). No text is painted into
  any image; all lettering is HTML/CSS.
- **Font:** [Ma Shan Zheng](https://fonts.google.com/specimen/Ma+Shan+Zheng) by Ma Shan Zheng, SIL Open Font License
  1.1. A subset with only the title glyphs is bundled at `assets/fonts/` together with its licence.
- **Sound:** every sound is synthesized live in the browser with WebAudio. There are no audio files and no
  recorded or third-party audio.

## License

[MIT](LICENSE). The bundled font keeps its own licence (OFL 1.1, `assets/fonts/MaShanZheng-OFL.txt`).

---

## 中文简介

2026 年 12 月的一个周五深夜，民俗学学生**林晓月**独自走进即将拆除的「时光照相馆」。底片显影的那一刻，她被困在
1937 年与 2026 年之间。午夜 12 点前，她要完成沈念慈等了九十年的仪式：**把名字写回去，把照片挂回去**。

- 手机竖屏优先，电脑也能玩；约 15–20 分钟；建议戴耳机，声音默认开启，右上角可关。
- 四道连环谜题：暗房红灯 / 镜中藏数 / 补脸 / 送她走；双结局，坏结局可以回溯，不用重开。
- 亲手打开：拨密码转轮、推开箱盖、插钥匙转锁拉抽屉、抽出松砖。
- 20 张物件近景、开场过场、9 个恐怖彩蛋；越接近午夜，大堂越暗。
- 线索本里有折叠提示，卡住时可以看一眼。

在线试玩：https://978206624.github.io/xianying/ · Kiro 使用说明：[KIRO.md](KIRO.md) · 剧情设计：[STORY_DESIGN.md](STORY_DESIGN.md)
