# 技术约定 — 《显影》

## 技术栈
- 纯静态：HTML5 + CSS3 + 原生 JavaScript（ES2017+），**无构建步骤、无框架、无依赖包**
- 托管：GitHub Pages（仓库根目录即站点根，入口 `index.html`）
- 版本控制：git，提交信息简洁明了；Muse 负责核验与推送（代码由 Kiro 写）

## 前端实现约定
- 单页面、双区域（大堂 Lobby / 暗房 Darkroom）同页切换（淡入淡出）
- 美术以 CSS + 内联 SVG 为主；3 张氛围背景图（大堂/暗房/镜中婚礼）放 `assets/bg/`，README 注明"比赛期间生成素材"
- 交互：pointer events 优先（`pointerup` 统一处理点按/触摸），热点有微光呼吸提示（CSS 动画）
- 状态机：游戏进度用简单 state 对象 + 谜题解锁标志（`solved = { lamp, mirror, face, farewell }`），链式门控：谜题 N 的热点在 `solved[N-1]` 为真前只给中性反馈
- 挂钟：`11:00 → 12:00`，每解开一题前进 15 分钟，驱动倒计时演出（不做真实时间压力）
- 存档：不做持久化（明确不做存档），重开即重置；坏结局用 `snapshot()/restore()` 回溯到烧照片之前
- 音效：WebAudio 合成风声/烛火/快门声，**默认静音**，可选开关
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
