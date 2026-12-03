# 《显影》 Xianying — 时光照相馆 · 中式恐怖解谜网页游戏

> Kiroween 2026 Costume Contest 参赛作品 / An original Chinese-horror point-and-tap
> escape-room web game, a tribute to the *Paper Bride*-style genre (fully original story & art).

## 玩法 / Gameplay

2026 年周五深夜，民俗学学生**林晓月**为了学年论文走进「时光照相馆」，底片显影的
瞬间被困进 1937 年与 2026 年之间的世界。午夜 12 点前，完成沈念慈等了九十年的
仪式——**把名字写回去、把照片挂回去**。

- 点按场景热点调查，拾取物品进背包；在背包里选中物品，再点场景使用
- 四道链式解锁的谜题（暗房红灯 / 镜中藏数 / 补脸 / 送她走），每解开一题挂钟前进 15 分钟
- 双结局：坏结局·替身（烧照片或写错名字触发，可反复回溯到 11:45）与真结局·记住（+ 尾声彩蛋）
- 线索本里有折叠提示，卡住时可以看一眼
- 流程约 15–20 分钟；桌面鼠标与手机触摸均可完整通关
- 音效为 WebAudio 合成，默认静音，可随时开关

> The game is a single static page: tap hotspots to investigate, pick up items,
> use them on the right spots, and solve four chained puzzles before midnight.
> Two endings; the bad ending can be rolled back instead of restarting.

## 运行方法 / How to run

无需构建、无依赖、无后端：

```bash
# 任选其一 / either way:
python3 -m http.server 8000     # 然后打开 http://localhost:8000
# 或直接用浏览器打开 index.html / or just open index.html in a browser
```

离线可玩：页面不请求任何外部资源（CDN、字体、脚本均无外链）。

开发自检 / dev checks：

```bash
node --check js/*.js   # 语法检查 / syntax
node test/smoke.js     # 无头全流程烟测（T2→T5、两种坏结局与多次回溯、真结局）/ headless full-run smoke
```

## 开发 / Development

```
index.html        唯一入口
css/style.css     全部样式
js/               state / scene / items / puzzles / notebook / audio / endings / main
assets/bg/        场景图（大堂、暗房、镜中婚礼、新娘出嫁照）
assets/characters/ 角色设定图（林晓月、沈念慈、老周与陈教授）
assets/items/     道具图标（生成图，缺省时用内联 SVG）
assets/ui/        界面材质（宣纸 / 暗木 / 印章，缺省时用 CSS）
tools/            生图清单 art-manifest.mjs 与脚本 gen-art.mjs（仅开发期）
docs/ART_PROMPTS.md 生图提示词与构图（由清单生成）
STORY_DESIGN.md   剧情、台词、谜题答案的唯一来源
.kiro/            Kiro 工作目录（steering / specs / hooks）
```

进度记录见 `PROGRESS.md`。提交按 `.kiro/specs/xianying/tasks.md` 的任务粒度进行：
代码由 Kiro 编写，Muse 负责核验与推送（Kiro 使用说明见 `.kiro/steering/`）。

## 素材来源 / Assets

- `assets/bg/` 四张场景图（大堂 / 暗房 / 镜中婚礼 / 新娘出嫁照）与
  `assets/characters/` 三张角色设定图（林晓月 / 沈念慈 / 老周与陈教授）为比赛期间
  用 AI 生成、经人工筛选与修改的原创美术；剧情、台词、谜题均为原创。
- 未使用任何现有游戏的美术资产。All art was AI-generated during the contest
  period and curated by the team; the story, dialogue and puzzles are fully
  original. No third-party or *Paper Bride* assets are used.

## 语言 / Language

游戏内文字为中文；代码注释与本文档为中英双语（中文为主）。
