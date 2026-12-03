/* ============================================================
 * tools/art-manifest.mjs — 生图清单（唯一来源）/ art manifest (single source)
 * gen-art.mjs 读它调用生图接口；`node tools/gen-art.mjs --doc` 由它生成 docs/ART_PROMPTS.md。
 * 场景构图里的坐标（舞台百分比）与 js/scene.js 的热点坐标一一对应。
 * Layout coords (stage %) match the hotspot coords in js/scene.js.
 * ============================================================ */

/** 统一画风 / shared style (prompts describe traits; never name an existing game) */
export const STYLE =
  'Chinese folk-horror adventure game art, hand-painted 2D illustration, clean ink linework with soft cel shading, ' +
  'muted desaturated palette of charcoal, sepia and aged rice-paper tones with sparse vermilion red accents, ' +
  'subtle rice-paper grain texture, 1930s Republic of China era, quiet eerie atmosphere, unsettling but no gore, ' +
  'cinematic low-key lighting, highly detailed, original artwork. ' +
  'Absolutely no text, no letters, no Chinese characters, no numbers, no watermark, no signature, no UI elements.';

/** 角色画风补充 / character style addendum */
const CHAR =
  'Semi-realistic anime-influenced character design with restrained proportions and a delicate face, ' +
  'half-body portrait from the waist up, facing slightly to the side, calm expression, ' +
  'isolated on a fully transparent background, no floor, no shadow box, no frame.';

/** 道具画风补充 / item icon addendum */
const ITEM =
  'Single game inventory item icon, centered, three-quarter view, filling about 70% of the canvas, ' +
  'painted in the same hand-painted ink-and-wash style, soft rim light, ' +
  'isolated on a fully transparent background, no shadow, no frame, no text.';

/** 竖屏场景通用 / portrait scene common */
const SCENE =
  'Vertical portrait composition for a 9:16 mobile game screen, eye-level interior view, ' +
  'every object listed below must be clearly visible, separated from each other and easy to tap, ' +
  'keep all important objects inside the central 84% of the width (the left and right edges will be cropped), ' +
  'leave the top 7% and bottom 5% as calm dark areas with no important objects (UI overlays sit there).';

/**
 * size: 'portrait' = 1024x1536（2:3，舞台按 9:16 居中裁两侧）| 'square' = 1024x1024
 * transparent: 需要透明背景 PNG/WebP
 * layout: 构图位置（舞台 %，x 横向 / y 纵向），写进提示词，也写进文档
 */
export const ART = [
  /* ------------------------------ 场景 / scenes ------------------------------ */
  {
    id: 'lobby', out: 'assets/bg/lobby.webp', size: 'portrait', transparent: false, group: '场景',
    title: '大堂',
    prompt:
      'The front lobby of an abandoned 1930s Chinese photo studio at night, lit by a single dim oil lamp and a faint red glow ' +
      'leaking from a half-open door on the right. Dusty, old, silent.',
    layout: [
      ['window',         12, 18, 'a tall latticed wooden window on the upper left; outside is pure black void, no street, no lights'],
      ['makeup-chart',   32, 20, 'a hanging vertical paper scroll painting of a bride\'s makeup (eyebrows, eyes, lips), no writing'],
      ['wall-clock',     50, 11, 'an old round pendulum wall clock high on the back wall, centered'],
      ['family-photo',   68, 19, 'a large framed sepia family group photo whose faces are smeared and blurred, an empty gap in the middle of the group'],
      ['wall-frame',     88, 25, 'an empty dark wooden picture frame hanging on the right wall, small blank brass plate below it'],
      ['main-door',      10, 48, 'heavy closed double wooden entrance door on the left, iron ring handles, keyhole'],
      ['mirror',         30, 46, 'a tall standing dressing mirror with carved wooden frame, glass covered in grey dust'],
      ['phone',          72, 49, 'a modern smartphone lying face-up on the counter top, screen dark (the only modern object)'],
      ['price-table',    52, 57, 'a yellowed paper price list pinned to the left side of the counter, blank lines only'],
      ['counter',        70, 56, 'a long dark lacquered wooden shop counter across the right-middle of the room'],
      ['darkroom-door',  89, 51, 'a narrow door on the far right, slightly ajar, deep red light spilling out of the gap'],
      ['counter-drawer', 62, 65, 'a half-open drawer in the counter front'],
      ['small-drawer',   78, 65, 'a small closed drawer in the counter front with a tiny brass padlock'],
      ['altar',          30, 82, 'a low offering table in the lower left with two red candles'],
      ['incense',        38, 79, 'a bronze incense burner on the offering table, cold ash'],
      ['matches',        21, 85, 'a small old matchbox on the corner of the offering table'],
      ['wooden-box',     67, 86, 'a camphor-wood chest on the floor, brass clasp with a four-wheel combination lock']
    ]
  },
  {
    id: 'darkroom', out: 'assets/bg/darkroom.webp', size: 'portrait', transparent: false, group: '场景',
    title: '暗房',
    prompt:
      'A cramped 1930s photographic darkroom drenched in deep red safelight, chemical trays, drying photos clipped on a string, ' +
      'damp stained walls, claustrophobic and eerie.',
    layout: [
      ['lamp-center',  50, 14, 'the middle of THREE identical red safelight lamps hanging in a row, a small blank wooden plaque under it'],
      ['lamp-left',    22, 19, 'the left of the three red safelight lamps, small blank wooden plaque under it'],
      ['lamp-right',   78, 19, 'the right of the three red safelight lamps, small blank wooden plaque under it'],
      ['formula-page', 13, 37, 'a torn page of old paper pinned to the left wall, blank'],
      ['(decor)',      50, 31, 'a string across the room with blank photo prints clipped on it (decoration only)'],
      ['alcove',       85, 46, 'one loose brick in the right wall with a visibly wider dark gap around it'],
      ['photo-stand',  30, 59, 'a small empty wooden easel / photo drying rack standing on the bench'],
      ['dev-tray',     62, 67, 'a shallow enamel developing tray full of still dark liquid on the workbench'],
      ['back-door',    11, 87, 'the door back to the lobby in the lower left corner, dim'],
    ]
  },
  {
    id: 'mirror-wedding', out: 'assets/bg/mirror-wedding.webp', size: 'portrait', transparent: false, group: '场景',
    title: '镜中婚礼（擦镜后揭示）',
    prompt:
      'Seen through an oval antique mirror with a carved wooden frame: a 1937 Chinese wedding hall inside the reflection, ' +
      'red silk drapes, candles, blurred guests standing still. In the center a bride in a red wedding dress and phoenix crown, ' +
      'her face hidden behind a round silk fan held in front of it; the fan surface is plain and blank. ' +
      'Outside the mirror frame is darkness. Dreamlike, cold, beautiful and wrong.'
  },
  {
    id: 'bride-photo', out: 'assets/bg/bride-photo.webp', size: 'portrait', transparent: false, group: '场景',
    title: '无脸新娘照（补脸谜题）',
    prompt:
      'An aged sepia studio wedding portrait photograph from 1937 with a white deckled border, slightly stained. ' +
      'A bride in a dark wedding dress and phoenix crown sits centered, upper body. Her face is a completely smooth blank oval of pale paper: ' +
      'no eyebrows, no eyes, no nose, no mouth. The blank face oval is centered horizontally at about 40% from the top of the image ' +
      'and fills about 30% of the image width. Unsettling.'
  },
  {
    id: 'bride-photo-done', out: 'assets/bg/bride-photo-done.webp', size: 'portrait', transparent: false, group: '场景',
    title: '补脸完成的新娘照',
    prompt:
      'The same aged sepia 1937 studio wedding portrait with a white deckled border: a bride in a dark wedding dress and phoenix crown, ' +
      'upper body, centered. Now she has a gentle beautiful face with long-distant-mountain eyebrows, clear autumn-water eyes ' +
      'and small vermilion lips, the only red in the sepia photo. She looks straight at the viewer with a faint sad smile. ' +
      'Face centered horizontally at about 40% from the top.'
  },
  {
    id: 'intro', out: 'assets/bg/intro.webp', size: 'portrait', transparent: false, group: '场景',
    title: '开场：照相馆外景',
    prompt:
      'Exterior of an old two-storey 1930s Chinese photo studio at the end of a narrow alley at night, wooden shopfront, ' +
      'a blank signboard, one red paper lantern, wet stone pavement, a flowerpot by the door. Seen from a distance, lonely and silent. ' +
      'Leave the lower half of the image fairly dark and simple (text will be overlaid there).'
  },
  {
    id: 'ending-bad', out: 'assets/bg/ending-bad.webp', size: 'portrait', transparent: false, group: '场景',
    title: '坏结局·替身',
    prompt:
      'A young woman in a red 1930s Chinese wedding dress and veil stands in an open doorway, seen from behind; ' +
      'beyond the door is a ghostly 1937 wedding procession in the night with red lanterns and pale faceless figures waiting for her. ' +
      'Cold, fateful, quiet. Lower third dark for text.'
  },
  {
    id: 'ending-true', out: 'assets/bg/ending-true.webp', size: 'portrait', transparent: false, group: '场景',
    title: '真结局·记住',
    prompt:
      'Dawn light pouring through the open front door of an old Chinese photo studio lobby; on the wall a framed sepia wedding portrait ' +
      'of a bride with a gentle face hangs straight in its frame, dust floating in warm golden light. Peaceful, bittersweet. Lower third calm for text.'
  },

  /* ------------------------------ 立绘 / portraits ------------------------------ */
  {
    id: 'lin', out: 'assets/characters/lin-xiaoyue.webp', size: 'portrait', transparent: true, group: '立绘',
    title: '林晓月（主角，20 岁）',
    prompt:
      'Lin Xiaoyue, a 20-year-old Chinese female university student of folklore in 2026, shoulder-length black hair, ' +
      'dark wool coat over a cream sweater, a vintage film camera on a strap around her neck, curious but frightened eyes. ' + CHAR
  },
  {
    id: 'shen', out: 'assets/characters/shen-nianzi.webp', size: 'portrait', transparent: true, group: '立绘',
    title: '沈念慈（1937 年的新娘）',
    prompt:
      'Shen Nianci, a young Chinese bride from 1937, red embroidered wedding jacket and phoenix crown with dangling beads, ' +
      'pale skin, gentle sad eyes, faint smile, slightly translucent ghostly edges, a few red threads drifting around her. ' +
      'Her face resembles a 20-year-old modern girl (she is that girl\'s great-grandmother). ' + CHAR
  },
  {
    id: 'prof', out: 'assets/characters/supporting.webp', size: 'portrait', transparent: true, group: '立绘',
    title: '陈教授（尾声）',
    prompt:
      'Professor Chen, a Chinese male university professor in his late fifties, grey hair, round wire glasses, ' +
      'tweed jacket, holding a thesis manuscript, kind but knowing, slightly unsettling smile. ' + CHAR
  },

  /* ------------------------------ 道具 / items ------------------------------ */
  ...[
    ['handkerchief', '手帕',       'a folded clean old white cotton handkerchief with a tiny red embroidered plum blossom in one corner'],
    ['matches',      '火柴',       'a small old Chinese paper matchbox, slightly open, a few wooden matches with red heads'],
    ['negative',     '底片·婚礼', 'a single old glass-plate photographic negative, dark amber, a ghostly inverted figure of a bride faintly visible'],
    ['note',         '字条',       'a small folded scrap of old yellowed paper, edges torn, faint brush strokes (illegible, not real characters)'],
    ['diary',        '日记',       'a thin thread-bound old Chinese diary with a faded red cloth cover'],
    ['rouge',        '胭脂',       'a small round antique porcelain rouge box, lid open, vivid vermilion rouge inside'],
    ['brush',        '毛笔',       'a Chinese calligraphy brush with a bamboo handle and a black wolf-hair tip, a drop of red ink at the tip'],
    ['brassKey',     '黄铜钥匙',  'a small ornate antique brass key with a round bow'],
    ['genealogy',    '族谱残页',  'a torn page of an old family genealogy book, one line struck through with a red ink stroke, illegible brush marks'],
    ['photoFaceless','婚礼照（无脸）', 'a small sepia wedding photograph with a white deckled border, the bride\'s face is a blank pale oval'],
    ['photoDone',    '婚礼照（完成）', 'a small sepia wedding photograph with a white deckled border, the bride has a gentle face and small red lips']
  ].map(([id, title, desc]) => ({
    id: 'item-' + id, out: 'assets/items/' + id + '.webp', size: 'square', transparent: true, group: '道具',
    title, prompt: desc + '. ' + ITEM
  })),

  /* ------------------------------ 界面材质 / UI textures ------------------------------ */
  {
    id: 'ui-paper', out: 'assets/ui/paper.webp', size: 'square', transparent: false, group: '界面',
    title: '宣纸底纹（对话框 / 线索本 / 阅读）',
    prompt:
      'Seamless tileable texture of aged Chinese rice paper, warm off-white with faint fibres, light foxing stains and very subtle ' +
      'water marks, evenly lit, flat, no objects, no text, no border. Texture only.'
  },
  {
    id: 'ui-wood', out: 'assets/ui/wood.webp', size: 'square', transparent: false, group: '界面',
    title: '暗色木纹（道具栏 / 顶栏）',
    prompt:
      'Seamless tileable texture of very dark old lacquered rosewood, deep brown-black with faint red undertone, fine grain, ' +
      'slight wear, evenly lit, flat, no objects, no text. Texture only.'
  },
  {
    id: 'ui-seal', out: 'assets/ui/seal.webp', size: 'square', transparent: true, group: '界面',
    title: '朱红印章底（按钮 / 选中标记）',
    prompt:
      'A blank square Chinese vermilion seal stamp impression with rough uneven edges and ink texture, the inside is solid red ' +
      'with no characters, centered, isolated on a fully transparent background.'
  }
];

/* ------------------------------ 近景 / close-ups ------------------------------
 * 每个可调查物件一张独立近景图（js/fx.js CLOSEUPS）。
 * 生成时从场景原图截取该物件局部作为参考（crop: [场景, 中心 x%, 中心 y%, 宽 %, 宽高比]），
 * 走 /images/edits 重画成近景，保证画风、光线与场景一致。
 * One standalone close-up per object; the scene crop is only a reference for edits. */
const CLOSE =
  'A detailed close-up illustration of this object, as the player leans in to examine it: the object fills most of the frame, ' +
  'sharp and richly detailed, same materials, colours and lighting as the reference image, shallow depth of field, dark vignette around the edges. ' +
  'Use the reference image only for the object design and mood; repaint it as a new close-up, do not just enlarge it.';
const closeup = (id, title, scene, cx, cy, w, ratio, desc) => ({
  id: 'closeup-' + id, out: 'assets/closeups/' + id + '.webp', size: 'square', transparent: false, group: '近景',
  title, crop: [scene, cx, cy, w, ratio], prompt: desc + '. ' + CLOSE
});
ART.push(
  closeup('main-door',      '大门',   'lobby', 13, 53, 26, 3 / 4, 'Heavy closed double wooden entrance doors of an old Chinese shop, iron ring knockers, a dark empty keyhole, chipped red lacquer, shut tight'),
  closeup('window',         '窗户',   'lobby', 13, 22, 24, 3 / 4, 'A tall latticed wooden window; behind the lattice there is only a flat pitch-black void, no street, no lights, no sky'),
  closeup('phone',          '手机',   'lobby', 69, 54, 16, 1,     'A modern black smartphone lying on an old lacquered wooden counter, the screen dark and dead with a faint reflection, the only modern object'),
  closeup('wall-clock',     '挂钟',   'lobby', 48, 16, 20, 3 / 4, 'An old round pendulum wall clock with a dark wooden case and brass pendulum; the clock face has only plain tick marks and NO hands at all, no numerals; the face is centred in the upper half of the image'),
  closeup('makeup-chart',   '妆容图', 'lobby', 33, 29, 18, 3 / 4, 'A hanging vertical paper scroll painting of a 1930s Chinese bride\'s face showing her eyebrows, eyes and red lips, with a phoenix crown; no writing anywhere on the scroll'),
  closeup('family-photo',   '全家福', 'lobby', 60, 31, 38, 1,     'A large framed sepia family group photograph; every face is smeared and blurred as if wiped by a finger, and there is an empty gap in the middle of the group where one person is missing'),
  closeup('wall-frame',     '相框',   'lobby', 88, 29, 20, 3 / 4, 'An empty dark carved wooden picture frame hanging on a stained wall, nothing inside but the bare wall, a small blank brass plate below it'),
  closeup('counter',        '柜台',   'lobby', 72, 58, 36, 1,     'The top of an old dark lacquered wooden shop counter painted with faded red flowers, polished smooth, a small brass oil lamp burning at one end'),
  closeup('price-table',    '价目表', 'lobby', 52, 59, 16, 3 / 4, 'A yellowed paper price list pinned to the side of a wooden counter, ruled lines that are empty and blank, no writing, curled corners'),
  closeup('counter-drawer', '抽屉',   'lobby', 58, 67, 24, 1,     'A half-open wooden drawer under a shop counter; inside lies a neatly folded clean white cotton handkerchief with a tiny red embroidered plum blossom'),
  closeup('small-drawer',   '小抽屉', 'lobby', 77, 67, 18, 1,     'A small closed wooden drawer in a counter front, locked with a tiny old brass padlock'),
  closeup('mirror',         '试衣镜', 'lobby', 33, 55, 30, 9 / 16, 'A tall standing dressing mirror with a carved wooden frame; the glass is covered in a thick layer of grey dust so nothing can be seen in it except a faint dark shape'),
  closeup('altar',          '供桌',   'lobby', 24, 84, 34, 1,     'A low Chinese offering table with two unlit red candles, a bronze incense burner, an inkstone and an ink stick'),
  closeup('incense',        '香炉',   'lobby', 29, 80, 18, 1,     'A bronze three-legged incense burner filled with cold grey ash and a few burnt-out incense stubs'),
  closeup('matches',        '火柴',   'lobby', 14, 83, 14, 1,     'An old small paper matchbox lying on the corner of a wooden offering table, a few red-tipped wooden matches'),
  closeup('wooden-box',     '木箱',   'lobby', 72, 82, 36, 1,     'A camphor-wood chest with carved flowers and a brass clasp holding a four-wheel combination lock; the lock wheels are plain and blank, no digits'),
  closeup('formula-page',   '残页',   'darkroom', 11, 39, 18, 3 / 4, 'A torn, stained page of old paper pinned to a damp darkroom wall under red light, covered in faded illegible brush marks, not real characters'),
  closeup('photo-stand',    '照片架', 'darkroom', 34, 60, 30, 1,     'A small empty wooden easel and photo drying rack standing on a darkroom workbench under deep red safelight'),
  closeup('dev-tray',       '显影盘', 'darkroom', 63, 69, 34, 1,     'A shallow white enamel developing tray with rusty edges, full of perfectly still dark liquid that mirrors the red safelights above'),
  closeup('alcove',         '暗格',   'darkroom', 85, 49, 20, 1,     'One loose brick in a damp darkroom wall, slightly pulled out, a visibly wider dark gap around it hinting at a hidden niche')
);

/* ------------------------------ 立绘差分 / portrait variants ------------------------------
 * 以选定立绘为底（base）走 /images/edits，只改表情或遮脸，保证是同一个人。
 * Edited from the chosen portrait so face, hair and clothes stay identical. */
const VARIANT =
  'Edit this exact character portrait. Keep the same person, same face shape, hairstyle, clothing, accessories, pose, framing, ' +
  'art style and fully transparent background; change only what is described next.';
const variant = (id, out, base, title, change) => ({
  id, out, base, size: 'portrait', transparent: true, group: '立绘差分', title, prompt: VARIANT + ' ' + change
});
ART.push(
  variant('shen-veiled', 'assets/characters/shen-veiled.webp', 'assets/characters/shen-nianzi.webp',
    '沈念慈·无脸（补脸前）',
    'A sheer red silk bridal veil now hangs from the phoenix crown down past her chin and completely hides her face; ' +
    'behind the veil there are no visible facial features at all, only a pale blank oval. Eerie and still.'),
  variant('shen-peace', 'assets/characters/shen-peace.webp', 'assets/characters/shen-nianzi.webp',
    '沈念慈·释然（被记住后）',
    'Her expression is now peaceful and released: eyes softly lowered, a gentle relieved smile, a single tear on her cheek, ' +
    'her translucent ghostly edges glowing faintly warm.'),
  variant('lin-shocked', 'assets/characters/lin-shocked.webp', 'assets/characters/lin-xiaoyue.webp',
    '林晓月·震惊（身世被说破）',
    'Her expression is now shocked: eyes wide open, pupils small, lips parted, shoulders pulled back as if recoiling, one hand gripping the camera strap.'),
  variant('lin-resolved', 'assets/characters/lin-resolved.webp', 'assets/characters/lin-xiaoyue.webp',
    '林晓月·坚定（决定帮她）',
    'Her expression is now determined and resolved: jaw set, brows slightly lowered, steady eyes looking straight ahead, no fear.'),
  variant('lin-relieved', 'assets/characters/lin-relieved.webp', 'assets/characters/lin-xiaoyue.webp',
    '林晓月·释然（天亮）',
    'Her expression is now exhausted and relieved: a faint tired smile, eyes glistening with tears, shoulders relaxed, soft warm dawn light on her face.')
);

/* ------------------------------ 开启 / opening ------------------------------
 * 近景「打开后」：以对应近景为底改图，构图不变。*-empty 以 *-open 为底（先出 open、挑好再出 empty）。
 * 场景补丁：从场景图截一块，改成打开后的样子，游戏里按原位置叠回场景（js/fx.js PATCHES）。
 * Opened close-ups are edits of the closed ones; *-empty is an edit of *-open.
 * Scene patches are edited crops laid back over the scene at the same spot. */
const KEEP =
  'Edit this exact image. Keep the same framing, camera angle, perspective, size, materials, colours, lighting and art style; ' +
  'change only what is described next.';
const opened = (id, base, title, change) => ({
  id: 'closeup-' + id, out: 'assets/closeups/' + id + '.webp', base, size: 'square', transparent: false, group: '开启',
  title, prompt: KEEP + ' ' + change
});
ART.push(
  opened('wooden-box-open', 'assets/closeups/wooden-box.webp', '木箱·打开（日记、胭脂、毛笔、钥匙）',
    'The chest lid is now lifted wide open and leaning back, the brass combination lock hangs unlatched from the clasp. ' +
    'Inside, on faded red silk lining, lie a thin thread-bound diary with a faded red cloth cover, a small round porcelain rouge box with vermilion rouge, ' +
    'a calligraphy brush with a bamboo handle, and a small ornate brass key. Warm candle light falls into the open chest.'),
  opened('wooden-box-empty', 'assets/closeups/wooden-box-open.webp', '木箱·打开后（空）',
    'The open chest is now empty: remove the diary, the rouge box, the brush and the key, leaving only the faded red silk lining.'),
  opened('small-drawer-open', 'assets/closeups/small-drawer.webp', '小抽屉·打开（族谱残页）',
    'The small drawer is now pulled half open and the tiny brass padlock hangs open from its hasp. ' +
    'Inside the drawer lies a torn, yellowed page of an old family genealogy book covered in illegible brush marks, one line struck through with red ink.'),
  opened('small-drawer-empty', 'assets/closeups/small-drawer-open.webp', '小抽屉·打开后（空）',
    'The open drawer is now empty: remove the genealogy page, leaving only the bare dusty wooden bottom of the drawer.'),
  opened('alcove-open', 'assets/closeups/alcove.webp', '暗格·打开（底片、字条）',
    'The loose brick has now been pulled out and lies on the ledge below, revealing a dark square niche in the wall. ' +
    'Inside the niche rest a single old amber glass-plate photographic negative and a small folded scrap of yellowed paper, lit by the red safelight.'),
  opened('alcove-empty', 'assets/closeups/alcove-open.webp', '暗格·打开后（空）',
    'The niche is now empty: remove the negative and the folded paper, leaving only the dark hollow and crumbling mortar.')
);
const patch = (id, scene, cx, cy, w, ratio, title, change) => ({
  id: 'patch-' + id, out: 'assets/patches/' + id + '.webp', size: 'square', transparent: false, group: '场景补丁',
  title, crop: [scene, cx, cy, w, ratio], patch: true, prompt: KEEP + ' ' + change
});
ART.push(
  patch('wooden-box', 'lobby', 72, 80, 40, 1.125, '大堂·木箱开着',
    'The camphor-wood chest on the floor is now open: its lid is lifted up and leaning back, the brass combination lock hangs unlatched, the chest is empty.'),
  patch('small-drawer', 'lobby', 77, 67, 20, 1.4, '大堂·小抽屉开着',
    'The small drawer with the tiny brass padlock (the right-hand drawer) is now pulled half open and empty, its padlock hanging open. Everything else stays exactly the same.'),
  patch('alcove', 'darkroom', 85, 49, 22, 1.24, '暗房·砖已抽出',
    'The loose brick in the wall is now pulled out completely, revealing an empty dark square niche in the wall.')
);

/** 接口尺寸 / API sizes */
export const SIZES = { portrait: '1024x1536', square: '1024x1024' };

/**
 * 舞台 9:16 → 源图 2:3 的横向换算：舞台只显示源图中间 84.4% 宽度。
 * Stage (9:16) shows the central 84.4% width of the 2:3 source image.
 */
export const CROP = (9 / 16) / (2 / 3); // 0.84375
export const stageToSrcX = (x) => Math.round((1 - CROP) / 2 * 100 + x * CROP);

/** 拼出最终提示词 / final prompt text */
export function fullPrompt(a) {
  let p = a.prompt;
  if (a.layout) {
    p += ' ' + SCENE + ' Object placement (x = % of image width from the left, y = % of image height from the top): ' +
      a.layout.map(([, x, y, d]) => `${d} at about x ${stageToSrcX(x)}%, y ${y}%`).join('; ') + '.';
  }
  // 接口会忽略 size 自选比例，竖版场景在提示词里再强调一次 / the API may ignore `size`
  if (a.size === 'portrait' && !a.transparent) p += ' ' + TALL;
  return p + ' ' + STYLE;
}

export const TALL = 'Tall vertical portrait-orientation image in 9:16 aspect ratio, much taller than wide, never landscape.';
