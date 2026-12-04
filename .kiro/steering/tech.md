# 技术约定 — 《显影》

## 技术栈
- 纯静态：HTML5 + CSS3 + 原生 JavaScript（ES2017+），**无构建步骤、无框架、无依赖包**
- 托管：GitHub Pages（仓库根目录即站点根，入口 `index.html`）
- 版本控制：git，提交信息简洁明了；Muse 负责核验与推送（代码由 Kiro 写）

## 前端实现约定
- 单页面、双区域（大堂 Lobby / 暗房 Darkroom）同页切换（淡入淡出）
- **竖屏 9:16 固定舞台**（对齐纸嫁衣手游的竖屏手感）：场景图 1024×1536 生成，舞台居中 cover 裁两侧；热点坐标是舞台百分比，与 `tools/art-manifest.mjs` 构图一一对应
- 美术两档：生成图到位前用 CSS 渐变 + 内联 SVG 兜底；`js/art.js` 探测到图片后给 `<html>` 加 `art-<key>` 类切换材质；场景图按构图生成后把 `ART_ALIGNED` 设为 true，热点变透明点击区 + 微光
- 生图：`tools/gen-art.mjs`（仅开发期，读 `IMAGE_API_URL` / `IMAGE_API_KEY` / `IMAGE_MODEL` 环境变量，密钥不入库）；画面里不出现文字，文字由页面叠加；提示词只描述画风特征，不写任何现有游戏名
- 美术：场景/立绘/道具/界面材质由 GPT 生图（清单见 `docs/ART_PROMPTS.md`），放 `assets/bg|characters|items|ui/`，README 注明"比赛期间生成素材"
- 交互：pointer events 优先（`pointerup` 统一处理点按/触摸），热点有微光呼吸提示（CSS 动画）
- 状态机：游戏进度用简单 state 对象 + 谜题解锁标志（`solved = { lamp, mirror, face, farewell }`），链式门控：谜题 N 的热点在 `solved[N-1]` 为真前只给中性反馈
- 挂钟：`11:00 → 12:00`，每解开一题前进 15 分钟，驱动倒计时演出（不做真实时间压力）
- 存档：不做持久化（明确不做存档），重开即重置；坏结局用 `snapshot()/restore()` 回溯到烧照片之前
- 声音：全部 WebAudio 现场合成（不用音频文件），**默认开启**，右上角可关；点封面那一下解锁 AudioContext。不做背景音乐，只做环境声 + 事件音效
- 第三方素材（音频、图片、字体）进仓库前先读授权：必须允许随公开源码一起再分发（CC0、OFL 等）。Mixkit 这类「禁止与源文件一起再分发」的素材不能入库
- 性能预算：单页加载（不含背景图）< 2MB；无网络请求即可玩（离线可用）

## 语言与注释
- 游戏内文字：中文
- 代码注释、README：中英双语（中文为主，附英文说明）

## 质量与兼容
- 目标浏览器：桌面 Chrome（最新两个大版本）+ 手机浏览器（iOS Safari / Android Chrome）
- 移动端需 viewport meta、响应式布局、触摸目标 ≥ 44px
- 禁止外链 CDN 资源（离线可玩）；禁止使用任何纸嫁衣原作资产；剧情台词不得偏离 STORY_DESIGN.md

## 交付物
- 仓库根目录：`index.html`、样式、脚本、资产、`STORY_DESIGN.md`、`README.md`（玩法、运行方法、Kiro 使用说明、素材来源）
- `/.kiro`（steering、specs、hooks）在仓库内且**不**被 gitignore
