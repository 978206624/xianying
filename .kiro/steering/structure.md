# 仓库结构 — 《显影》

```
xianying/  (时光照相馆)
├── index.html            # 唯一入口：大堂/暗房两区域、开场叠层、背包、线索本、结局叠层
├── css/
│   └── style.css         # 全部样式：配色（暗房红/黑/金）、区域切换、热点微光、红灯 flicker、移动端适配
├── js/
│   ├── state.js          # 游戏状态对象、solved 标志（lamp/mirror/face/farewell）、挂钟、计时、snapshot/restore
│   ├── scene.js          # 大堂/暗房热点注册表、pointerup 事件委托、区域切换
│   ├── items.js          # 物品表与背包逻辑（拾取、选中、useItemOn(hotspotId)）
│   ├── puzzles.js        # 四道谜题（暗房红灯 / 镜中藏数 / 补脸 / 送她走·双结局）
│   ├── notebook.js       # 线索本：8 项线索的发现与渲染
│   ├── audio.js          # WebAudio 合成风声/烛火/快门，默认静音
│   ├── endings.js        # 坏结局·替身（可回溯）、真结局·记住 + 尾声彩蛋、重开
│   └── main.js           # 打字机开场、启动装配
├── assets/
│   └── bg/               # 3 张氛围背景（大堂/暗房/镜中婚礼，README 注明来源）
├── .kiro/
│   ├── steering/         # product.md / tech.md / structure.md（本目录）
│   ├── specs/xianying/   # requirements.md / design.md / tasks.md
│   └── hooks/
├── STORY_DESIGN.md       # 剧情、台词、谜题答案的唯一来源
└── README.md             # 玩法、运行方法、Kiro 使用说明、素材来源（中英双语）
```

## 约定
- 无构建步骤：浏览器直接加载 `index.html`；脚本按依赖顺序用普通 `<script>` 标签引入
- 双区域单场景：大堂与暗房是同页内两个可切换视图层，非多场景系统
- 逻辑与表现分离：state 只存数据，渲染由 scene/puzzles 读状态后更新 DOM
- 提交按 tasks.md 的任务粒度进行，一次任务一个（或一组相关）提交
