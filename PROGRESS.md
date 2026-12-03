# 进度 / Progress

按 `.kiro/specs/xianying/tasks.md` 记录每个任务的完成与验证结果。
验证方式：本地 `python3 -m http.server 8123` + curl 全资源 200；`node --check` 语法；
`node test/smoke.js` 无头全流程烟测（DOM 桩驱动 T2→T5 全链路）。

## T1 项目骨架 / Skeleton — 完成 ✔

- [x] T1.1 `index.html`：viewport、两区域容器、开场叠层（打字机）、消息条、背包栏、线索本、结局/独白/阅读/镜中婚礼/密码盘/补脸/写名/确认叠层，脚本按依赖顺序引入
- [x] T1.2 `css/style.css`：暗房红/黑/金配色、两区域淡入切换、热点微光呼吸、红灯 flicker、挂钟抖动、竖屏适配、触摸目标 ≥ 44px
- [x] T1.3 `js/state.js`：state（含回溯字段表 SNAPSHOT_KEYS）、msg()、挂钟、monologue（支持立绘）、snapshot()/restore()、resetState()
- [x] T1.4 `js/scene.js`：大堂 17 + 暗房 8 热点注册表（内联 SVG 图标）、stage 级 pointerup 委托、区域切换
- [x] T1.5 `js/items.js`：11 件物品表、背包渲染、选中/取消、useItemOn + registerUse 通道、组合钩子
- [x] T1.6 `js/notebook.js`：8 项线索、发现/渲染/面板
- [x] T1.7 `js/audio.js`：风/烛火/快门/切换声，默认静音 + HUD 开关
- [x] T1.8 `js/endings.js` + `js/main.js`：结局框架、打字机开场（可跳过）、boot 装配
- [x] T1.9 场景元素：3 张背景接入（webp）+ SVG 热点图标
- [x] T1.10 `README.md` 中英双语；`/.kiro` 未被 gitignore（仓库无 .gitignore）
- [x] T1.11 验证通过（HTTP 200 / node --check / DOM id 交叉核对）

## 素材接入 / Assets wired — 完成 ✔

- 大堂背景 `assets/bg/lobby.webp`、暗房背景 `assets/bg/darkroom.webp`（替换 SVG 占位，SVG 保留作降级）
- `mirror-wedding.webp` → 擦镜后的镜中婚礼揭示叠层
- `bride-photo.webp` → 补脸谜题照片
- `lin-xiaoyue / shen-nianzi / supporting.webp` → 独白立绘（反转 2、沈念慈长台词、真结局尾声）
- 全部 7 张图片 curl 200

## T2 谜题一：暗房红灯 — 完成 ✔

- [x] T2.1 价目表：正面价目 → 背面口诀「先死后生，方能归」，入线索本
- [x] T2.2 三盏红灯（左生/中死/右归），正确序 **中→左→右**；错序全灭 + 提示，无限重试
- [x] T2.3 显影口诀残页入线索本
- [x] T2.4 暗格：底片·婚礼 + 字条（入线索本）
- [x] T2.5 显影动画（快门声 + 停顿）→ 无脸新娘 → 林晓月的脸；反转 1 独白；底片背字入线索本
- [x] T2.6 solved.lamp、挂钟 11:15、链式解锁（镜/箱此前只给中性反馈）
- [x] T2.7 烟测：正序通关、错序重试、物品入包（smoke: lampOpen / negative+note / solved.lamp / clock 11:15）

## T3 谜题二：镜中藏数 — 完成 ✔

- [x] T3.1 抽屉得手帕；选中手帕擦镜 → 镜中婚礼揭示（mirror-wedding.webp）+ 团扇「冬月初七」
- [x] T3.2 密码盘 UI（数字键盘 + 退/开），**1107** 开箱，错码弹回可重试
- [x] T3.3 开箱得日记（三页翻页阅读叠层）、胭脂、毛笔、黄铜钥匙
- [x] T3.4 黄铜钥匙开小抽屉 → 族谱残页（阅读叠层）入线索本
- [x] T3.5 演出：镜中人台词（沈念慈立绘）+ 林晓月独白「她等了我九十年」
- [x] T3.6 solved.mirror、挂钟 11:30、解锁补脸
- [x] T3.7 烟测全过（smoke: handkerchief / mirrorRevealed / boxOpen / box items / wrong code retry / genealogy / clock 11:30）

## T4 谜题三：补脸 — 完成 ✔

- [x] T4.1 妆容图热点：「眉如远山，眼含秋水，唇点朱砂」入线索本
- [x] T4.2 前置校验：胭脂 + 毛笔缺件给提示
- [x] T4.3 照片三个可点区域（眉/眼/唇），按 **眉→眼→唇**；点错晕开（blur + 抖动）清空重试
- [x] T4.4 成功：沈念慈长段台词（立绘逐条）+ 反转 3 独白 → 得婚礼照·完成
- [x] T4.5 solved.face、挂钟 11:45、snapshot()（进入谜题 4 前）
- [x] T4.6 烟测全过（smoke: photo overlay / faceSeq reset / solved.face / photoDone / snapshot taken）

## T5 谜题四：送她走（双结局）— 完成 ✔

- [x] T5.1 进入谜题 4 前 `snapshot()`（T4 末尾触发）
- [x] T5.2 陷阱：火柴（或照片）→ 香炉 → 确认「真的要烧吗？」→ 坏结局·替身（门外 1937 婚礼、穿嫁衣、黑屏白字）
- [x] T5.3 坏结局界面：回到烧照片之前（`restore()`）+ 重新开始
- [x] T5.4 真解 A：毛笔 × 婚礼照 → 写「沈念慈」确认
- [x] T5.5 真解 B：写名照片 → 墙上相框 → 新娘「谢谢你，记得我」→ 挂钟 12:00、门开天亮
- [x] T5.6 真结局画面（原文）+ 尾声彩蛋（陈教授立绘台词 + 毕业照角落嫁衣女人）+ 用时 + 重开
- [x] T5.7 顺序校验：未写名字挂照片 → 引导回写名字（smoke: unnamed hang refused）
- [x] T5.8 烟测：坏结局回溯后状态完整（照片/时钟 11:45/线索不丢、火柴可重取），真结局全链路 12:00（smoke: bad ending / rolled back / matches re-obtainable / clock 12:00 / photosHanged / true ending / all 8 clues）

## T6 验收 — 命令行可验证项完成 ✔

- [x] 全流程通关（含中途坏结局 → 回溯 → 真结局）：`node test/smoke.js` SMOKE PASSED（39 项断言）
- [x] 8 项线索全部可发现；挂钟 11:00→11:15→11:30→11:45→12:00
- [x] 页面资源全部 200；`node --check` 全部通过
- [ ] 移动端真机核验（iOS Safari / Android Chrome）—— 需人工/Muse
- [ ] 演示视频（≤3 分钟）与提交材料 —— 待做

## 运行 / Run

```bash
python3 -m http.server 8000   # 打开 http://localhost:8000
node test/smoke.js             # 无头全流程烟测
```
