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
- [x] T4.3 照片三个可点区域（眉/眼/唇），按 **唇→眉→眼**（剧情打磨后调整，见下）；点错晕开（blur + 抖动）清空重试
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

## 剧情与逻辑打磨 / Story & logic polish — 完成 ✔

剧情（STORY_DESIGN.md 同步更新）：
- [x] 血缘：沈念慈拍出嫁照时一半魂留在底片里，另一半照常嫁进城东陆家、生儿育女；外婆是她女儿，林晓月是外曾孙女
- [x] 婆家改为城东陆家（避开同姓不婚）；「毕业论文」→「学年论文」
- [x] 被困时间线：序幕冲洗「大堂底片」时被困；暗格里的婚礼底片是第二张
- [x] 反转 1：脸是林晓月的，随即褪成空白；补脸成功后「眉眼跟我很像——可那不是我」
- [x] 序幕：手机聊天记录（导师微信 + 馆主两条短信）→ 打字机独白（加入外婆的故事）→ 进馆独白
- [x] 反转 2 移到试衣镜前（擦镜后移开目光时镜中人开口）；挂钟 11:30 改在木箱打开时

逻辑修复：
- [x] 回溯可反复使用（快照不再清空）；回溯不丢已发现的线索
- [x] 婚礼照描述随 nameWritten 动态生成，回溯后一致
- [x] 照片架、谜题二完成后的提示与实际一致
- [x] 写名字改为背包内组合（毛笔 × 婚礼照，双向）

体验：
- [x] 烧照片确认只问「真的要烧吗？」；补脸后提示只并列香炉与空相框；没火柴不能烧
- [x] 写名字三选一：林晓月 → 坏结局·替身（可回溯）；陆沈氏 → 重写；沈念慈 → 正解
- [x] 补脸顺序改为唇→眉→眼（妆容图小字「朱砂先落，远山后起，秋水最后」）
- [x] 新线索 9「相框铭牌：沈氏 · 民国二十六年冬」；全家福正中空一个位置
- [x] 线索本顶部折叠提示（按进度）；试衣镜可再看；物品用错后自动取消选中；手机热点图标
- [x] 烟测 55 项全过；Playwright 真浏览器（390×844）走通序幕 → 真结局，两次回溯，无报错

## 竖屏 UI 重设计 / Portrait UI redesign — 完成 ✔

- [x] 9:16 固定舞台、宣纸/暗木/朱砂界面、对话框名牌、线装线索本、铜锁密码盘、纸签写名
- [x] `js/art.js`：生成图到位自动替换材质；`ART_ALIGNED` 开关（透明点击区 + 微光 + 灯下刻字叠加）
- [x] 生图清单 `tools/art-manifest.mjs`（25 张）+ 脚本 `tools/gen-art.mjs` + 文档 `docs/ART_PROMPTS.md`
- [x] 出图：OpenAI 兼容接口，模型 `gpt-image-2.5`，每张 2 个候选（接口地址与 key 只放环境变量，不入库）
- [x] 挑图 → `--pick`（PNG 转 WebP）→ 按成图重定 `js/scene.js` 全部 25 个热点；补脸 `.face-zone` 改为眉 31.5% / 眼 37% / 唇 44.5%
- [x] `ART_ALIGNED = true`；`node --check`、`node test/smoke.js` 通过；Playwright 390×844 / 1280×720 截图核对

选定 / picks: lobby 2 · darkroom 2 · lin 1 · shen 2 · prof 1 · mirror-wedding 2 · bride-photo 2 · bride-photo-done 7（由 bride-photo 2 用 `--from` 改出）·
intro 1 · ending-bad 3 · ending-true 3 · 道具：note 2，其余 1 · 界面：paper 1 / wood 1 / seal 1

实测备注 / notes:
- 接口不严格按 `size` 出图：竖版场景实际为 941×1672（9:16），整图显示不裁切；结局第一轮出过 16:9 横图，已在提示词里强调 9:16。
- 道具与印章裁掉透明边、缩到 ≤256px（道具格只有 50px）；场景、立绘保留原尺寸。
- 补脸三区按照片百分比定尺寸（宽 34%、高 5.5%），上下相接不重叠；手机上每区约 120×26px。
- 已知小瑕疵：真结局墙上那张照片里的新娘与补脸照不是同一个人；需要的话可用 `--from bride-photo-done:7` 重做。

重新出某张图 / redo one image:
`IMAGE_API_URL=<接口>/v1/images/generations IMAGE_MODEL=gpt-image-2.5 IMAGE_API_KEY=<key> node tools/gen-art.mjs --only <id> --n 2`，
然后 `SHARP_DIR=<装有 sharp 的目录> node tools/gen-art.mjs --pick <id>:<k>`。

## 沉浸感 / Immersion — 完成 ✔

- [x] 开场过场（`js/fx.js` Cutscene）：外景推近 → 暗房药水盘里照片显影、柜台后浮出新娘 → 关门黑闪 + 舞台一震 → 淡入大堂；约 9 秒，轻点跳过
- [x] 主角露脸：开场 4 句独白配林晓月立绘与名牌（文字未改）
- [x] 道具：点背包道具 = 直接使用（选中），同时背包上方弹出不挡操作的小卡（大图 + 名字 + 描述，4.2 秒收起）；手机上也能看到描述
- [x] 拾取动画：道具在画面中央弹出「获得 · X」再飞进格子；排队播放，有浮层时等它关掉
- [x] 近景：20 个物件各一张独立近景图（`assets/closeups/`），配原调查文字，点任意处返回；挂钟近景不画指针，由 CSS 按游戏时间画
  - 抽屉、火柴的近景画着道具本身，只在拿到道具那一下显示
  - 谜题浮层（镜子、密码锁、补脸……）打开时不弹近景
  - 生成方式：`closeup()` 从场景正式图截局部作参考，走 `/images/edits`（需 `SHARP_DIR`）
- [x] 纯演出：状态仍在原处同步更新；`node test/smoke.js` 通过（`fx.js` 已加入烟测加载列表）

## 封面 / Title screen — 完成 ✔

- [x] 启动先进封面：开场外景图做底（缓慢推近），招牌上写「时光照相馆」，灯笼光闪烁，二楼窗口每 11 秒闪过一次新娘的影子，地面薄雾
- [x] 大字「显影」+ 朱红印「时光照相」+「中式民俗恐怖解谜」+ 闪烁的「轻点开始」；点任意处（或回车/空格）淡出，再开始聊天记录
- [x] 手机撑满全屏；宽屏居中 9:16，两侧用同图模糊铺满；画中物件按原图百分比定位，任何比例都对得上

## 运行 / Run

```bash
python3 -m http.server 8000   # 打开 http://localhost:8000
node test/smoke.js             # 无头全流程烟测
```
