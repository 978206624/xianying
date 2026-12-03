# 美术生图清单 / Art prompts

> 由 `node tools/gen-art.mjs --doc` 从 `tools/art-manifest.mjs` 生成，请改清单而不是改本文件。

## 规格

- 舞台固定 **9:16 竖屏**。场景图按 1024×1536（2:3）生成，显示时居中裁掉左右各约 7.8%，所以重要物件都在中间 84% 宽度内。
- **实测（2026-12，gpt-image-2.5）**：接口不严格按 size 出图。竖版场景实际返回 941×1672（9:16），舞台整图显示、不裁切，`js/scene.js` 热点按成图实测坐标；所以竖版场景提示词里会再强调 9:16。PNG 由 `--pick` 转 WebP。`--from <id>:<k>` 走 `/images/edits`，`size=auto` 保持原图比例（补脸前后两张照片靠它对齐）。
- 立绘、道具、印章用**透明背景**；场景与底纹不透明。全部输出 WebP。
- 画面里**不出现任何文字**：灯下的「生/死/归」、价目表、妆容图、铭牌等文字都由游戏用 CSS 叠加，避免生图写错字。
- 提示词只描述画风特征，不写任何现有游戏名，保证原创。

## 统一画风

中式民俗恐怖、2D 手绘、干净墨线 + 柔和赛璐璐上色、炭灰/棕褐/旧宣纸低饱和色调配少量朱红、宣纸颗粒、民国 1930 年代、静而诡、不血腥。

```
Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 场景

### 大堂  `lobby`

- 输出：`assets/bg/lobby.webp`（1024x1536）
- 构图（舞台坐标 x/y %，括号内为源图 x %；对应 `js/scene.js` 热点）：

| 热点 | x | y | 物件 |
|---|---|---|---|
| window | 12（18） | 18 | a tall latticed wooden window on the upper left; outside is pure black void, no street, no lights |
| makeup-chart | 32（35） | 20 | a hanging vertical paper scroll painting of a bride's makeup (eyebrows, eyes, lips), no writing |
| wall-clock | 50（50） | 11 | an old round pendulum wall clock high on the back wall, centered |
| family-photo | 68（65） | 19 | a large framed sepia family group photo whose faces are smeared and blurred, an empty gap in the middle of the group |
| wall-frame | 88（82） | 25 | an empty dark wooden picture frame hanging on the right wall, small blank brass plate below it |
| main-door | 10（16） | 48 | heavy closed double wooden entrance door on the left, iron ring handles, keyhole |
| mirror | 30（33） | 46 | a tall standing dressing mirror with carved wooden frame, glass covered in grey dust |
| phone | 72（69） | 49 | a modern smartphone lying face-up on the counter top, screen dark (the only modern object) |
| price-table | 52（52） | 57 | a yellowed paper price list pinned to the left side of the counter, blank lines only |
| counter | 70（67） | 56 | a long dark lacquered wooden shop counter across the right-middle of the room |
| darkroom-door | 89（83） | 51 | a narrow door on the far right, slightly ajar, deep red light spilling out of the gap |
| counter-drawer | 62（60） | 65 | a half-open drawer in the counter front |
| small-drawer | 78（74） | 65 | a small closed drawer in the counter front with a tiny brass padlock |
| altar | 30（33） | 82 | a low offering table in the lower left with two red candles |
| incense | 38（40） | 79 | a bronze incense burner on the offering table, cold ash |
| matches | 21（26） | 85 | a small old matchbox on the corner of the offering table |
| wooden-box | 67（64） | 86 | a camphor-wood chest on the floor, brass clasp with a four-wheel combination lock |

```
The front lobby of an abandoned 1930s Chinese photo studio at night, lit by a single dim oil lamp and a faint red glow leaking from a half-open door on the right. Dusty, old, silent. Vertical portrait composition for a 9:16 mobile game screen, eye-level interior view, every object listed below must be clearly visible, separated from each other and easy to tap, keep all important objects inside the central 84% of the width (the left and right edges will be cropped), leave the top 7% and bottom 5% as calm dark areas with no important objects (UI overlays sit there). Object placement (x = % of image width from the left, y = % of image height from the top): a tall latticed wooden window on the upper left; outside is pure black void, no street, no lights at about x 18%, y 18%; a hanging vertical paper scroll painting of a bride's makeup (eyebrows, eyes, lips), no writing at about x 35%, y 20%; an old round pendulum wall clock high on the back wall, centered at about x 50%, y 11%; a large framed sepia family group photo whose faces are smeared and blurred, an empty gap in the middle of the group at about x 65%, y 19%; an empty dark wooden picture frame hanging on the right wall, small blank brass plate below it at about x 82%, y 25%; heavy closed double wooden entrance door on the left, iron ring handles, keyhole at about x 16%, y 48%; a tall standing dressing mirror with carved wooden frame, glass covered in grey dust at about x 33%, y 46%; a modern smartphone lying face-up on the counter top, screen dark (the only modern object) at about x 69%, y 49%; a yellowed paper price list pinned to the left side of the counter, blank lines only at about x 52%, y 57%; a long dark lacquered wooden shop counter across the right-middle of the room at about x 67%, y 56%; a narrow door on the far right, slightly ajar, deep red light spilling out of the gap at about x 83%, y 51%; a half-open drawer in the counter front at about x 60%, y 65%; a small closed drawer in the counter front with a tiny brass padlock at about x 74%, y 65%; a low offering table in the lower left with two red candles at about x 33%, y 82%; a bronze incense burner on the offering table, cold ash at about x 40%, y 79%; a small old matchbox on the corner of the offering table at about x 26%, y 85%; a camphor-wood chest on the floor, brass clasp with a four-wheel combination lock at about x 64%, y 86%. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗房  `darkroom`

- 输出：`assets/bg/darkroom.webp`（1024x1536）
- 构图（舞台坐标 x/y %，括号内为源图 x %；对应 `js/scene.js` 热点）：

| 热点 | x | y | 物件 |
|---|---|---|---|
| lamp-center | 50（50） | 14 | the middle of THREE identical red safelight lamps hanging in a row, a small blank wooden plaque under it |
| lamp-left | 22（26） | 19 | the left of the three red safelight lamps, small blank wooden plaque under it |
| lamp-right | 78（74） | 19 | the right of the three red safelight lamps, small blank wooden plaque under it |
| formula-page | 13（19） | 37 | a torn page of old paper pinned to the left wall, blank |
| (decor) | 50（50） | 31 | a string across the room with blank photo prints clipped on it (decoration only) |
| alcove | 85（80） | 46 | one loose brick in the right wall with a visibly wider dark gap around it |
| photo-stand | 30（33） | 59 | a small empty wooden easel / photo drying rack standing on the bench |
| dev-tray | 62（60） | 67 | a shallow enamel developing tray full of still dark liquid on the workbench |
| back-door | 11（17） | 87 | the door back to the lobby in the lower left corner, dim |

```
A cramped 1930s photographic darkroom drenched in deep red safelight, chemical trays, drying photos clipped on a string, damp stained walls, claustrophobic and eerie. Vertical portrait composition for a 9:16 mobile game screen, eye-level interior view, every object listed below must be clearly visible, separated from each other and easy to tap, keep all important objects inside the central 84% of the width (the left and right edges will be cropped), leave the top 7% and bottom 5% as calm dark areas with no important objects (UI overlays sit there). Object placement (x = % of image width from the left, y = % of image height from the top): the middle of THREE identical red safelight lamps hanging in a row, a small blank wooden plaque under it at about x 50%, y 14%; the left of the three red safelight lamps, small blank wooden plaque under it at about x 26%, y 19%; the right of the three red safelight lamps, small blank wooden plaque under it at about x 74%, y 19%; a torn page of old paper pinned to the left wall, blank at about x 19%, y 37%; a string across the room with blank photo prints clipped on it (decoration only) at about x 50%, y 31%; one loose brick in the right wall with a visibly wider dark gap around it at about x 80%, y 46%; a small empty wooden easel / photo drying rack standing on the bench at about x 33%, y 59%; a shallow enamel developing tray full of still dark liquid on the workbench at about x 60%, y 67%; the door back to the lobby in the lower left corner, dim at about x 17%, y 87%. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 镜中婚礼（擦镜后揭示）  `mirror-wedding`

- 输出：`assets/bg/mirror-wedding.webp`（1024x1536）

```
Seen through an oval antique mirror with a carved wooden frame: a 1937 Chinese wedding hall inside the reflection, red silk drapes, candles, blurred guests standing still. In the center a bride in a red wedding dress and phoenix crown, her face hidden behind a round silk fan held in front of it; the fan surface is plain and blank. Outside the mirror frame is darkness. Dreamlike, cold, beautiful and wrong. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 无脸新娘照（补脸谜题）  `bride-photo`

- 输出：`assets/bg/bride-photo.webp`（1024x1536）

```
An aged sepia studio wedding portrait photograph from 1937 with a white deckled border, slightly stained. A bride in a dark wedding dress and phoenix crown sits centered, upper body. Her face is a completely smooth blank oval of pale paper: no eyebrows, no eyes, no nose, no mouth. The blank face oval is centered horizontally at about 40% from the top of the image and fills about 30% of the image width. Unsettling. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 补脸完成的新娘照  `bride-photo-done`

- 输出：`assets/bg/bride-photo-done.webp`（1024x1536）

```
The same aged sepia 1937 studio wedding portrait with a white deckled border: a bride in a dark wedding dress and phoenix crown, upper body, centered. Now she has a gentle beautiful face with long-distant-mountain eyebrows, clear autumn-water eyes and small vermilion lips, the only red in the sepia photo. She looks straight at the viewer with a faint sad smile. Face centered horizontally at about 40% from the top. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 开场：照相馆外景  `intro`

- 输出：`assets/bg/intro.webp`（1024x1536）

```
Exterior of an old two-storey 1930s Chinese photo studio at the end of a narrow alley at night, wooden shopfront, a blank signboard, one red paper lantern, wet stone pavement, a flowerpot by the door. Seen from a distance, lonely and silent. Leave the lower half of the image fairly dark and simple (text will be overlaid there). Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 坏结局·替身  `ending-bad`

- 输出：`assets/bg/ending-bad.webp`（1024x1536）

```
A young woman in a red 1930s Chinese wedding dress and veil stands in an open doorway, seen from behind; beyond the door is a ghostly 1937 wedding procession in the night with red lanterns and pale faceless figures waiting for her. Cold, fateful, quiet. Lower third dark for text. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 真结局·记住  `ending-true`

- 输出：`assets/bg/ending-true.webp`（1024x1536）

```
Dawn light pouring through the open front door of an old Chinese photo studio lobby; on the wall a framed sepia wedding portrait of a bride with a gentle face hangs straight in its frame, dust floating in warm golden light. Peaceful, bittersweet. Lower third calm for text. Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 立绘

### 林晓月（主角，20 岁）  `lin`

- 输出：`assets/characters/lin-xiaoyue.webp`（1024x1536，透明背景）

```
Lin Xiaoyue, a 20-year-old Chinese female university student of folklore in 2026, shoulder-length black hair, dark wool coat over a cream sweater, a vintage film camera on a strap around her neck, curious but frightened eyes. Semi-realistic anime-influenced character design with restrained proportions and a delicate face, half-body portrait from the waist up, facing slightly to the side, calm expression, isolated on a fully transparent background, no floor, no shadow box, no frame. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 沈念慈（1937 年的新娘）  `shen`

- 输出：`assets/characters/shen-nianzi.webp`（1024x1536，透明背景）

```
Shen Nianci, a young Chinese bride from 1937, red embroidered wedding jacket and phoenix crown with dangling beads, pale skin, gentle sad eyes, faint smile, slightly translucent ghostly edges, a few red threads drifting around her. Her face resembles a 20-year-old modern girl (she is that girl's great-grandmother). Semi-realistic anime-influenced character design with restrained proportions and a delicate face, half-body portrait from the waist up, facing slightly to the side, calm expression, isolated on a fully transparent background, no floor, no shadow box, no frame. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 陈教授（尾声）  `prof`

- 输出：`assets/characters/supporting.webp`（1024x1536，透明背景）

```
Professor Chen, a Chinese male university professor in his late fifties, grey hair, round wire glasses, tweed jacket, holding a thesis manuscript, kind but knowing, slightly unsettling smile. Semi-realistic anime-influenced character design with restrained proportions and a delicate face, half-body portrait from the waist up, facing slightly to the side, calm expression, isolated on a fully transparent background, no floor, no shadow box, no frame. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 道具

### 手帕  `item-handkerchief`

- 输出：`assets/items/handkerchief.webp`（1024x1024，透明背景）

```
a folded clean old white cotton handkerchief with a tiny red embroidered plum blossom in one corner. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 火柴  `item-matches`

- 输出：`assets/items/matches.webp`（1024x1024，透明背景）

```
a small old Chinese paper matchbox, slightly open, a few wooden matches with red heads. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 底片·婚礼  `item-negative`

- 输出：`assets/items/negative.webp`（1024x1024，透明背景）

```
a single old glass-plate photographic negative, dark amber, a ghostly inverted figure of a bride faintly visible. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 字条  `item-note`

- 输出：`assets/items/note.webp`（1024x1024，透明背景）

```
a small folded scrap of old yellowed paper, edges torn, faint brush strokes (illegible, not real characters). Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 日记  `item-diary`

- 输出：`assets/items/diary.webp`（1024x1024，透明背景）

```
a thin thread-bound old Chinese diary with a faded red cloth cover. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 胭脂  `item-rouge`

- 输出：`assets/items/rouge.webp`（1024x1024，透明背景）

```
a small round antique porcelain rouge box, lid open, vivid vermilion rouge inside. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 毛笔  `item-brush`

- 输出：`assets/items/brush.webp`（1024x1024，透明背景）

```
a Chinese calligraphy brush with a bamboo handle and a black wolf-hair tip, a drop of red ink at the tip. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 黄铜钥匙  `item-brassKey`

- 输出：`assets/items/brassKey.webp`（1024x1024，透明背景）

```
a small ornate antique brass key with a round bow. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 族谱残页  `item-genealogy`

- 输出：`assets/items/genealogy.webp`（1024x1024，透明背景）

```
a torn page of an old family genealogy book, one line struck through with a red ink stroke, illegible brush marks. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 婚礼照（无脸）  `item-photoFaceless`

- 输出：`assets/items/photoFaceless.webp`（1024x1024，透明背景）

```
a small sepia wedding photograph with a white deckled border, the bride's face is a blank pale oval. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 婚礼照（完成）  `item-photoDone`

- 输出：`assets/items/photoDone.webp`（1024x1024，透明背景）

```
a small sepia wedding photograph with a white deckled border, the bride has a gentle face and small red lips. Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, painted in the same hand-painted ink-and-wash style, soft rim light, isolated on a fully transparent background, no shadow, no frame, no text. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 界面

### 宣纸底纹（对话框 / 线索本 / 阅读）  `ui-paper`

- 输出：`assets/ui/paper.webp`（1024x1024）

```
Seamless tileable texture of aged Chinese rice paper, warm off-white with faint fibres, light foxing stains and very subtle water marks, evenly lit, flat, no objects, no text, no border. Texture only. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗色木纹（道具栏 / 顶栏）  `ui-wood`

- 输出：`assets/ui/wood.webp`（1024x1024）

```
Seamless tileable texture of very dark old lacquered rosewood, deep brown-black with faint red undertone, fine grain, slight wear, evenly lit, flat, no objects, no text. Texture only. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 朱红印章底（按钮 / 选中标记）  `ui-seal`

- 输出：`assets/ui/seal.webp`（1024x1024，透明背景）

```
A blank square Chinese vermilion seal stamp impression with rough uneven edges and ink texture, the inside is solid red with no characters, centered, isolated on a fully transparent background. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 近景

### 大门  `closeup-main-door`

- 输出：`assets/closeups/main-door.webp`（1024x1024）

```
Heavy closed double wooden entrance doors of an old Chinese shop, iron ring knockers, a dark empty keyhole, chipped red lacquer, shut tight. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 窗户  `closeup-window`

- 输出：`assets/closeups/window.webp`（1024x1024）

```
A tall latticed wooden window; behind the lattice there is only a flat pitch-black void, no street, no lights, no sky. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 手机  `closeup-phone`

- 输出：`assets/closeups/phone.webp`（1024x1024）

```
A modern black smartphone lying on an old lacquered wooden counter, the screen dark and dead with a faint reflection, the only modern object. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 挂钟  `closeup-wall-clock`

- 输出：`assets/closeups/wall-clock.webp`（1024x1024）

```
An old round pendulum wall clock with a dark wooden case and brass pendulum; the clock face has only plain tick marks and NO hands at all, no numerals; the face is centred in the upper half of the image. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 妆容图  `closeup-makeup-chart`

- 输出：`assets/closeups/makeup-chart.webp`（1024x1024）

```
A hanging vertical paper scroll painting of a 1930s Chinese bride's face showing her eyebrows, eyes and red lips, with a phoenix crown; no writing anywhere on the scroll. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 全家福  `closeup-family-photo`

- 输出：`assets/closeups/family-photo.webp`（1024x1024）

```
A large framed sepia family group photograph; every face is smeared and blurred as if wiped by a finger, and there is an empty gap in the middle of the group where one person is missing. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 相框  `closeup-wall-frame`

- 输出：`assets/closeups/wall-frame.webp`（1024x1024）

```
An empty dark carved wooden picture frame hanging on a stained wall, nothing inside but the bare wall, a small blank brass plate below it. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 柜台  `closeup-counter`

- 输出：`assets/closeups/counter.webp`（1024x1024）

```
The top of an old dark lacquered wooden shop counter painted with faded red flowers, polished smooth, a small brass oil lamp burning at one end. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 价目表  `closeup-price-table`

- 输出：`assets/closeups/price-table.webp`（1024x1024）

```
A yellowed paper price list pinned to the side of a wooden counter, ruled lines that are empty and blank, no writing, curled corners. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 抽屉  `closeup-counter-drawer`

- 输出：`assets/closeups/counter-drawer.webp`（1024x1024）

```
A half-open wooden drawer under a shop counter; inside lies a neatly folded clean white cotton handkerchief with a tiny red embroidered plum blossom. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 小抽屉  `closeup-small-drawer`

- 输出：`assets/closeups/small-drawer.webp`（1024x1024）

```
A small closed wooden drawer in a counter front, locked with a tiny old brass padlock. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 试衣镜  `closeup-mirror`

- 输出：`assets/closeups/mirror.webp`（1024x1024）

```
A tall standing dressing mirror with a carved wooden frame; the glass is covered in a thick layer of grey dust so nothing can be seen in it except a faint dark shape. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 供桌  `closeup-altar`

- 输出：`assets/closeups/altar.webp`（1024x1024）

```
A low Chinese offering table with two unlit red candles, a bronze incense burner, an inkstone and an ink stick. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 香炉  `closeup-incense`

- 输出：`assets/closeups/incense.webp`（1024x1024）

```
A bronze three-legged incense burner filled with cold grey ash and a few burnt-out incense stubs. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 火柴  `closeup-matches`

- 输出：`assets/closeups/matches.webp`（1024x1024）

```
An old small paper matchbox lying on the corner of a wooden offering table, a few red-tipped wooden matches. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 木箱  `closeup-wooden-box`

- 输出：`assets/closeups/wooden-box.webp`（1024x1024）

```
A camphor-wood chest with carved flowers and a brass clasp holding a four-wheel combination lock; the lock wheels are plain and blank, no digits. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 残页  `closeup-formula-page`

- 输出：`assets/closeups/formula-page.webp`（1024x1024）

```
A torn, stained page of old paper pinned to a damp darkroom wall under red light, covered in faded illegible brush marks, not real characters. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 照片架  `closeup-photo-stand`

- 输出：`assets/closeups/photo-stand.webp`（1024x1024）

```
A small empty wooden easel and photo drying rack standing on a darkroom workbench under deep red safelight. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 显影盘  `closeup-dev-tray`

- 输出：`assets/closeups/dev-tray.webp`（1024x1024）

```
A shallow white enamel developing tray with rusty edges, full of perfectly still dark liquid that mirrors the red safelights above. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗格  `closeup-alcove`

- 输出：`assets/closeups/alcove.webp`（1024x1024）

```
One loose brick in a damp darkroom wall, slightly pulled out, a visibly wider dark gap around it hinting at a hidden niche. A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 立绘差分

### 沈念慈·无脸（补脸前）  `shen-veiled`

- 输出：`assets/characters/shen-veiled.webp`（1024x1536，透明背景）

```
Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, art style and fully transparent background; change only what is described next. A sheer red silk bridal veil now hangs from the phoenix crown down past her chin and completely hides her face; behind the veil there are no visible facial features at all, only a pale blank oval. Eerie and still. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 沈念慈·释然（被记住后）  `shen-peace`

- 输出：`assets/characters/shen-peace.webp`（1024x1536，透明背景）

```
Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, art style and fully transparent background; change only what is described next. Her expression is now peaceful and released: eyes softly lowered, a gentle relieved smile, a single tear on her cheek, her translucent ghostly edges glowing faintly warm. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 林晓月·震惊（身世被说破）  `lin-shocked`

- 输出：`assets/characters/lin-shocked.webp`（1024x1536，透明背景）

```
Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, art style and fully transparent background; change only what is described next. Her expression is now shocked: eyes wide open, pupils small, lips parted, shoulders pulled back as if recoiling, one hand gripping the camera strap. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 林晓月·坚定（决定帮她）  `lin-resolved`

- 输出：`assets/characters/lin-resolved.webp`（1024x1536，透明背景）

```
Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, art style and fully transparent background; change only what is described next. Her expression is now determined and resolved: jaw set, brows slightly lowered, steady eyes looking straight ahead, no fear. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 林晓月·释然（天亮）  `lin-relieved`

- 输出：`assets/characters/lin-relieved.webp`（1024x1536，透明背景）

```
Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, art style and fully transparent background; change only what is described next. Her expression is now exhausted and relieved: a faint tired smile, eyes glistening with tears, shoulders relaxed, soft warm dawn light on her face. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 开启

### 木箱·打开（日记、胭脂、毛笔、钥匙）  `closeup-wooden-box-open`

- 输出：`assets/closeups/wooden-box-open.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The chest lid is now lifted wide open and leaning back, the brass combination lock hangs unlatched from the clasp. Inside, on faded red silk lining, lie a thin thread-bound diary with a faded red cloth cover, a small round porcelain rouge box with vermilion rouge, a calligraphy brush with a bamboo handle, and a small ornate brass key. Warm candle light falls into the open chest. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 木箱·打开后（空）  `closeup-wooden-box-empty`

- 输出：`assets/closeups/wooden-box-empty.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The open chest is now empty: remove the diary, the rouge box, the brush and the key, leaving only the faded red silk lining. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 小抽屉·打开（族谱残页）  `closeup-small-drawer-open`

- 输出：`assets/closeups/small-drawer-open.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The small drawer is now pulled half open and the tiny brass padlock hangs open from its hasp. Inside the drawer lies a torn, yellowed page of an old family genealogy book covered in illegible brush marks, one line struck through with red ink. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 小抽屉·打开后（空）  `closeup-small-drawer-empty`

- 输出：`assets/closeups/small-drawer-empty.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The open drawer is now empty: remove the genealogy page, leaving only the bare dusty wooden bottom of the drawer. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗格·打开（底片、字条）  `closeup-alcove-open`

- 输出：`assets/closeups/alcove-open.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The loose brick has now been pulled out and lies on the ledge below, revealing a dark square niche in the wall. Inside the niche rest a single old amber glass-plate photographic negative and a small folded scrap of yellowed paper, lit by the red safelight. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗格·打开后（空）  `closeup-alcove-empty`

- 输出：`assets/closeups/alcove-empty.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The niche is now empty: remove the negative and the folded paper, leaving only the dark hollow and crumbling mortar. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

## 场景补丁

### 大堂·木箱开着  `patch-wooden-box`

- 输出：`assets/patches/wooden-box.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The camphor-wood chest on the floor is now open: its lid is lifted up and leaning back, the brass combination lock hangs unlatched, the chest is empty. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 大堂·小抽屉开着  `patch-small-drawer`

- 输出：`assets/patches/small-drawer.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The small drawer with the tiny brass padlock (the right-hand drawer) is now pulled half open and empty, its padlock hanging open. Everything else stays exactly the same. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

### 暗房·砖已抽出  `patch-alcove`

- 输出：`assets/patches/alcove.webp`（1024x1024）

```
Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; change only what is described next. The loose brick in the wall is now pulled out completely, revealing an empty dark square niche in the wall. Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, cinematic low-key lighting, highly detailed, original artwork. Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.
```

