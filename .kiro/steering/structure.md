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
│   ├── audio.js          # 合成音效 + 随挂钟升级的环境声（Ambience），默认开启
│   ├── endings.js        # 坏结局·替身（可回溯）、真结局·记住 + 尾声彩蛋、重开
│   ├── main.js           # 封面、打字机开场、启动装配
│   ├── art.js            # 可选美术探测（图到位才启用对应演出）
│   ├── fx.js             # 纯演出：开场过场、道具小卡、拾取动画、近景、开启演出、场景补丁
│   ├── interact.js       # 亲手打开：密码转轮、推箱盖、钥匙转锁拉抽屉、抽砖
│   └── eggs.js           # 恐怖彩蛋：随挂钟升级的压暗、9 个一次性惊吓
├── assets/
│   ├── bg/               # 场景与整屏画面（大堂、暗房、镜中婚礼、新娘照前后、开场外景、两个结局）
│   ├── characters/       # 立绘与表情差分（透明背景）
│   ├── closeups/         # 物件近景，含打开 / 空 两种状态
│   ├── patches/          # 场景补丁：打开后叠回场景图的局部
│   ├── items/            # 道具图标
│   ├── ui/               # 宣纸 / 暗木 / 印章材质
│   └── fonts/            # 封面毛笔字子集（OFL，附许可证）
├── tools/
│   ├── art-manifest.mjs  # 全部生图的唯一清单（提示词、构图坐标 = 热点坐标、截取区域）
│   ├── gen-art.mjs       # 出图 / --from 改图 / --pick 转 WebP（仅开发期）
│   └── hooks/            # .kiro/hooks 调用的脚本
├── test/                 # smoke.js + driver.js：无头全流程烟测
├── docs/                 # ART_PROMPTS.md（由清单生成）、SUBMISSION.md、截图
├── .kiro/
│   ├── steering/         # product.md / tech.md / structure.md（本目录）
│   ├── specs/xianying/   # requirements.md / design.md / tasks.md
│   └── hooks/            # 保存后烟测、清单→文档、提交前查密钥、收尾自检
├── STORY_DESIGN.md       # 剧情、台词、谜题答案的唯一来源
├── KIRO.md               # Kiro 使用说明（参赛材料）
└── README.md             # 试玩链接、玩法、英文攻略、素材来源
```

## 约定
- 无构建步骤：浏览器直接加载 `index.html`；脚本按依赖顺序用普通 `<script>` 标签引入
- 双区域单场景：大堂与暗房是同页内两个可切换视图层，非多场景系统
- 逻辑与表现分离：state 只存数据，渲染由 scene/puzzles 读状态后更新 DOM
- 演出只读状态：fx / interact / eggs 不改谜题状态，状态仍在原处同步更新（test/driver.js 依赖这一点）
- 提交按 tasks.md 的任务粒度进行，一次任务一个（或一组相关）提交
