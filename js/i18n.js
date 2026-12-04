/* ============================================================
 * i18n.js — 中英双语 / Chinese + English
 * 语言在 <head> 里就定好（window.XY_LANG：本地设置 > 浏览器语言），本文件最先加载。
 * 游戏代码里的中文都写成 T('中文')；英文模式查下面的表，查不到就退回中文。
 * The language is decided in <head>. Game code wraps Chinese text in T('…');
 * in English mode it is looked up below and falls back to Chinese if missing.
 * 英文表由 tools 脚本从翻译稿生成，键就是中文原文 / keys are the Chinese source text.
 * ============================================================ */
'use strict';

const LANG = (typeof window !== 'undefined' && window.XY_LANG === 'en') ? 'en' : 'zh';

/* 英文表 / English table */
const EN = /* @@EN@@ */ {
  "音效已关闭。": "Sound off.",
  "音效已开启。": "Sound on.",
  "咚。咚。咚。……有人在外面敲门。": "Knock. Knock. Knock. …Someone is knocking at the door outside.",
  "回到烧照片之前": "Go back to before the burning",
  "回到写名字之前": "Go back to before the name",
  "用时 / time: {0}": "Time: {0}",
  "重新开始": "Start over",
  "再玩一次": "Play again",
  "{0} 分 {1} 秒": "{0} min {1} s",
  "回到了写名字之前。她要的，是她自己的名字。": "Back to before you wrote the name. What she wants is her own name.",
  "回到了烧照片之前。这一次——别烧了。": "Back to before the burning. This time, don't burn it.",
  "获得 · {0}": "Found · {0}",
  "向上推，掀开箱盖": "Push up to lift the lid",
  "把钥匙拖到锁上": "Drag the key to the lock",
  "向右划，转动钥匙": "Swipe right to turn the key",
  "往下拉，拉开抽屉": "Pull down to open the drawer",
  "按住砖，往外抽": "Hold the brick and pull it out",
  "黄铜钥匙": "Brass key",
  "第 {0} 位：{1}": "Digit {0}: {1}",
  "手帕": "Handkerchief",
  "一块干净的旧手帕。": "A clean old handkerchief.",
  "火柴": "Matches",
  "供桌上的一盒火柴。": "A box of matches from the altar.",
  "底片·婚礼": "Negative · Wedding",
  "一张婚礼底片，还不知道显出来的是什么。": "A wedding negative. No telling yet what it will show.",
  "字条": "Note",
  "「我的脸丢了，帮我找回来。」": "“I lost my face. Help me find it.”",
  "日记": "Diary",
  "沈念慈的日记，写满三页。": "Shen Nianci's diary. Three full pages.",
  "胭脂": "Rouge",
  "一盒旧胭脂，颜色还很鲜。": "An old box of rouge. The colour is still bright.",
  "毛笔": "Brush",
  "一支狼毫，笔锋完好。": "A wolf-hair brush, its tip still perfect.",
  "小小的黄铜钥匙。": "A tiny brass key.",
  "族谱残页": "Family register page",
  "名字被划掉了，旁边写着「冬月初七出嫁」。": "A name struck out. Beside it: “Married on the 7th day of the 11th month.”",
  "婚礼照": "Wedding photo",
  "洗出来的婚礼照。那张脸褪掉了，新娘脸上一片空白。": "The developed wedding photo. The face has faded; the bride's face is blank.",
  "新娘有了脸。背面写着「沈念慈」。": "The bride has a face. On the back: “Shen Nianci”.",
  "显影完成的婚礼照，新娘有了脸。背面还空着。": "The finished wedding photo. The bride has a face. The back is still blank.",
  "获得了「{0}」。": "Got: {0}.",
  "选中了「{0}」，再点场景里的地方使用。": "{0} selected. Tap something in the room to use it.",
  "对「{0}」来说，{1}这里用不上。": "{0}: no use on the {1}.",
  "对「{0}」来说，这里用不上。": "{0}: no use here.",
  "陈教授 · 微信": "Prof. Chen · WeChat",
  "周五 15:12": "Fri 15:12",
  "城西还有一间没拆的老照相馆，叫时光照相馆，民国年间开业，设备和档案都完整，下周一就拆了。你去拍点素材。": "There's an old photo studio in the west of the city that hasn't been torn down yet: the Time Photo Studio. It opened in the Republican era, and the equipment and archives are all intact. It's being demolished next Monday. Go and shoot some material.",
  "周师傅（馆主）· 短信": "Master Zhou (keeper) · SMS",
  "周五 21:47": "Fri 21:47",
  "小林，老伴突然不舒服，我得去趟医院，今晚陪不了你。钥匙在门口花盆下，拍完放柜台就行，我明早来开门。": "Xiao Lin, my wife has suddenly taken ill and I have to go to the hospital, so I can't be there tonight. The key is under the flowerpot by the door. Leave it on the counter when you're done. I'll open up in the morning.",
  "周五 21:48": "Fri 21:48",
  "今晚别烧东西，挂回去。": "Don't burn anything tonight. Hang it back.",
  "2026 年 12 月，星期五，晚上十一点。": "December 2026. Friday, eleven at night.",
  "我的学年论文选题是《民国照相馆与民间丧葬影像》。": "My term paper is on “Republican-Era Photo Studios and Folk Funerary Imagery.”",
  "选这个题，是因为外婆讲过的一个故事：家里曾经有一张没有脸的新娘照片。": "I chose it because of a story my grandmother told me: our family once had a photo of a bride with no face.",
  "我一直以为，那只是吓唬小孩的鬼故事。": "I always thought it was just a ghost story to scare children.",
  "馆主短信的最后一句，我当时没看懂：今晚别烧东西，挂回去。": "I didn't understand the last line of the keeper's text: don't burn anything tonight, hang it back.",
  "现在懂了——太晚了。": "Now I do. Too late.",
  "我在柜台上找到一张旧底片，拿进暗房冲了。": "I found an old negative on the counter and developed it in the darkroom.",
  "照片上显出来的，是这间大堂。挂钟指着十一点，柜台后面站着一个穿嫁衣的女人。": "What came up on the print was this lobby. The clock read eleven, and behind the counter stood a woman in a wedding dress.",
  "就在那一刻，大堂的门在我身后合上了。": "At that moment, the lobby door shut behind me.",
  "挂钟停在十一点，秒针在抖。手机没信号。窗外……外面不是街道。": "The clock is stuck at eleven, its second hand trembling. No signal. Outside the window… it isn't the street.",
  "（点画面里的地方调查。最下面是背包；线索本在背包上方右侧，卡住时里面有提示。）": "(Tap things in the room to investigate. Your bag is at the bottom. The clue book is at the top right, with hints if you get stuck.)",
  "价目表口诀": "The verse on the price list",
  "柜台价目表背面写着一行小字：「先死后生，方能归。」": "On the back of the price list, in small writing: “Death first, then life; only then, return.”",
  "显影口诀残页": "Torn page: the developing verse",
  "暗房墙上的残页：先死后生，方能归。灯下之字，其序亦然。": "The torn page on the darkroom wall: Death first, then life; only then, return. The characters beneath the lamps go in the same order.",
  "暗格里的一张字条：「我的脸丢了，帮我找回来。」": "A note in the hidden niche: “I lost my face. Help me find it.”",
  "底片背面": "Back of the negative",
  "「1937 年冬月，沈念慈出嫁前夜。」": "“The 11th month of 1937. Shen Nianci, the night before her wedding.”",
  "日记三页": "Three diary pages",
  "沈念慈的日记。冬月初三：娘说初七我就出嫁了，嫁城东陆家……冬月初五：师傅说，照片会把人的魂留住一半……冬月初六：我把名字从族谱上划掉了。下一个，是我的外曾孙女。她会替我把名字写回去。": "Shen Nianci's diary. 11th month, 3rd day: Mother says I'll be married on the 7th, into the Lu family east of the city… 5th day: the photographer said a photograph keeps half of a person's soul… 6th day: I struck my name from the family register. The next one is my great-granddaughter. She will write my name back for me.",
  "新娘妆容图": "Bridal makeup scroll",
  "「眉如远山，眼含秋水，唇点朱砂。」下面一行小字：「朱砂先落，远山后起，秋水最后——点了睛，人就醒了。」": "“Brows like distant mountains, eyes like autumn water, lips dotted with cinnabar.” A line of small writing below: “Cinnabar falls first, the mountains rise next, autumn water comes last. Paint the eyes, and she wakes.”",
  "沈念慈的名字被划掉了，旁边写着「冬月初七出嫁」。": "Shen Nianci's name is struck out. Beside it: “Married on the 7th day of the 11th month.”",
  "馆主留言": "The keeper's message",
  "周师傅的短信：「今晚别烧东西，挂回去。」": "Master Zhou's text: “Don't burn anything tonight. Hang it back.”",
  "相框铭牌": "The frame's nameplate",
  "大堂墙上的空相框，框底铜铭牌：「沈氏 · 民国二十六年冬」。": "The empty frame on the lobby wall. A brass plate at the bottom: “Shen · Winter, Year 26 of the Republic (1937).”",
  "暗房里三盏红灯，灯下各有一个字。照口诀的先后点亮它们。": "Three red lamps in the darkroom, each with a character beneath it. Light them in the order the verse gives.",
  "柜台边的价目表，背面好像写着什么。（多点一次）": "The price list by the counter seems to have something on the back. (Tap it again.)",
  "暗房墙角的暗格开了。": "The niche in the darkroom wall is open.",
  "底片要显影：在背包里选中底片，再点暗房的显影盘。": "Develop the negative: select it in your bag, then tap the developing tray in the darkroom.",
  "大堂的试衣镜蒙着灰。在背包里选中手帕，再点镜子。": "The dressing mirror in the lobby is dusty. Select the handkerchief in your bag, then tap the mirror.",
  "大堂的试衣镜蒙着灰。柜台下的抽屉里，也许有能擦的东西。": "The dressing mirror in the lobby is dusty. The drawer under the counter might hold something to wipe it with.",
  "团扇上的日子，就是木箱的四位密码。冬月是农历几月？": "The date on the fan is the chest's four-digit code: the month, then the day, two digits each.",
  "把照片夹上暗房的照片架，照妆容图那行小字的先后给新娘补脸。朱砂、远山、秋水，各是哪里？": "Clip the photo to the darkroom photo stand and paint the bride's face in the order the small line on the makeup scroll gives. Cinnabar, distant mountains, autumn water: which part of the face is each?",
  "她说，要把名字写回去。（在背包里选毛笔，再点婚礼照。）写谁的名字——族谱和底片背面都有。": "She said to write the name back. (Select the brush in your bag, then tap the wedding photo.) Whose name? The family register page and the back of the negative both have it.",
  "馆主说：今晚别烧东西，挂回去。墙上那个空相框，在等这张照片。": "The keeper said: don't burn anything tonight, hang it back. The empty frame on the wall is waiting for this photo.",
  "【线索】{0} 已记入线索本。": "[Clue] {0} added to the clue book.",
  "线索本": "Clues",
  "卡住了？看一眼提示": "Stuck? Peek at a hint",
  "（还没有线索。多看看，多点点。）": "(No clues yet. Look around, tap around.)",
  "三盏灯一齐灭了。顺序……不对。": "All three lamps go out at once. The order… is wrong.",
  "三盏红灯齐齐亮起，墙角的暗格「咔」地弹开了。": "All three red lamps light up together, and the niche in the corner springs open with a click.",
  "药水一荡，底片上的影子慢慢浮上来……": "The developer ripples, and a shadow slowly rises on the print…",
  "照片里的新娘，没有脸。": "The bride in the photo has no face.",
  "不对——她有脸。": "No. She has a face.",
  "那张脸，是我的脸。": "That face is my face.",
  "再眨一眼，那张脸又褪了下去。新娘的脸上，只剩一片空白。": "I blink, and the face fades away again. Nothing is left on the bride's face but blankness.",
  "沈念慈的日记": "Shen Nianci's Diary",
  "冬月初三。娘说，冬月初七我就要出嫁了。嫁的是城东陆家的大少爷，我没见过他。": "The 3rd day of the 11th month. Mother says I am to be married on the 7th, to the eldest son of the Lu family east of the city. I have never seen him.",
  "冬月初五。今天去照相馆拍了出嫁照。师傅说，照片会把人的魂留住一半。我有点怕。": "The 5th day. Today I went to the photo studio for my wedding portrait. The photographer said a photograph keeps half of a person's soul. I am a little afraid.",
  "冬月初六，出嫁前夜。我把自己的名字从族谱上划掉了。我不是第一个，也不会是最后一个。下一个，是我的外曾孙女。她会回来，替我把名字写回去。": "The 6th day, the night before the wedding. I struck my own name from the family register. I am not the first, and I won't be the last. The next one is my great-granddaughter. She will come back and write my name back for me.",
  "一行名字被朱笔划掉了——「沈念慈」。旁边小字：「冬月初七出嫁」。": "One name has been struck out in red ink: “Shen Nianci”. In small writing beside it: “Married on the 7th day of the 11th month.”",
  "林晓月。A 大民俗学，大二。论文题目是《民国照相馆与民间丧葬影像》。\n——你以为，是你选了这个题吗？": "Lin Xiaoyue. Folklore, second year, A University. Your paper: “Republican-Era Photo Studios and Folk Funerary Imagery.”\nDid you think you chose that topic?",
  "她知道我的一切。她等了我九十年。": "She knows everything about me. She has waited ninety years for me.",
  "「眉如远山，眼含秋水，唇点朱砂。」\n下面一行小字：「朱砂先落，远山后起，秋水最后——点了睛，人就醒了。」": "“Brows like distant mountains, eyes like autumn water, lips dotted with cinnabar.”\nA line of small writing below: “Cinnabar falls first, the mountains rise next, autumn water comes last. Paint the eyes, and she wakes.”",
  "胭脂晕开了……顺序不对。妆容图下面那行小字，说的是先后。": "The rouge smears… wrong order. The small line under the makeup scroll gives the order.",
  "照片上那片空白里，慢慢长出了一张脸。眉眼跟我很像——可那不是我。": "In the blank space on the photo, a face slowly grows. Her brows and eyes look like mine, but she isn't me.",
  "谢谢你，晓月。你终于来了。": "Thank you, Xiaoyue. You've finally come.",
  "九十年前，我出嫁前夜，把自己的名字从族谱上划掉了——我不想嫁。可第二天，我还是上了陆家的花轿。": "Ninety years ago, on the night before my wedding, I struck my own name from the family register. I didn't want to marry. But the next day I still climbed into the Lu family's bridal sedan.",
  "拍出嫁照那天，我的魂有一半留在了底片里。嫁过去的那个我，生儿育女，过完了一辈子，却总像丢了什么。留下来的这一半，没有名字，哪儿也去不了。": "The day my wedding portrait was taken, half of my soul stayed in the negative. The me who married had children and lived a whole life, but always felt something was missing. The half that stayed has no name, and can go nowhere.",
  "我在这里等一个和我八字一样的人回来，替我把名字写回去。你的论文选题、导师给你的地址、馆主留下的钥匙——每一步，都是我牵着你走的。不是你选了这个题，是这个题选了你。": "I have waited here for someone born under the same stars as me to come back and write my name back. Your thesis topic, the address your professor gave you, the key the keeper left: I led you every step of the way. You didn't choose the topic. The topic chose you.",
  "照片显影的瞬间，你就走进底片里了。这里是 1937 年和 2026 年之间。只有把名字写回去，你才能走出去。": "The moment the photo developed, you walked into the negative. This place lies between 1937 and 2026. Only by writing the name back can you get out.",
  "你小时候，外婆给你讲过一张没有脸的新娘照片吧？那不是鬼故事。那是我。你外婆，是我的女儿。": "When you were little, your grandmother told you about a photo of a bride with no face, didn't she? That wasn't a ghost story. That was me. Your grandmother is my daughter.",
  "我不是来救她的。我是她等的人。我来这里，不是偶然。": "I didn't come to save her. I'm the one she was waiting for. I'm not here by chance.",
  "照片洗好了，新娘有了脸。供桌上的香炉，墙上的空相框……该怎么送她走？": "The photo is finished; the bride has a face. The incense burner on the altar, the empty frame on the wall… how do I send her home?",
  "照片里的新娘对我微微一笑，轻声说：\n「谢谢你，记得我。」": "The bride in the photo smiles at me and says softly:\n“Thank you for remembering me.”",
  "挂钟「咔、咔、咔」——十二点整。门开了，天亮了。": "The clock goes click, click, click. Midnight exactly. The door opens. It's dawn.",
  "火光一闪，照片卷成灰。门——开了？": "A flash of flame, and the photo curls into ash. The door… opens?",
  "你替她留下了。下一张底片里的人，是你。": "You stayed in her place. The one in the next negative is you.",
  "—— 坏结局 · 替身（可回到烧照片之前）": "— Bad ending · The Substitute (you can go back to before the burning)",
  "笔一落，照片里的新娘慢慢长出了我的脸。\n她从相框里走了出来。我，被关了进去。": "As the brush touches the paper, the bride in the photo slowly grows my face.\nShe steps out of the frame. And I am shut inside.",
  "你把自己的名字写了上去。下一张底片里的人，是你。": "You wrote your own name. The one in the next negative is you.",
  "—— 坏结局 · 替身（可回到写名字之前）": "— Bad ending · The Substitute (you can go back to before the name)",
  "墨迹慢慢洇开，散得干干净净。\n——她要的不是谁家的媳妇，是她自己的名字。": "The ink slowly spreads and fades to nothing.\n— She doesn't want to be somebody's wife. She wants her own name.",
  "框底一块铜铭牌：「沈氏 · 民国二十六年冬」。": "A brass plate at the bottom of the frame: “Shen · Winter, Year 26 of the Republic (1937).”",
  "沈念慈要的不是被送走，是被记住。\n有些名字不能被划掉。被记住的人，才不会真的消失。\n\n——《显影》完": "Shen Nianci didn't want to be sent away. She wanted to be remembered.\nSome names must not be struck out. Those who are remembered never truly vanish.\n\n— Xianying · The End",
  "你这篇论文，我三十年前也指导过一个学生写，题目一模一样。\n那个学生，叫沈念慈。": "Thirty years ago I supervised another student who wrote this very paper, with exactly the same title.\nThat student's name was Shen Nianci.",
  "最后一帧：林晓月的毕业照洗出来，角落里站着一个穿嫁衣的女人，正在对她笑。": "The last frame: Lin Xiaoyue's graduation photo comes out of the developer. In the corner stands a woman in a wedding dress, smiling at her.",
  "全家福一块二，单人半身八毛……字迹很旧。背面好像还写着什么。": "Family portrait, 1.20. Single, half-length, 0.80… The writing is very old. Something seems to be written on the back.",
  "背面一行小字：「先死后生，方能归。」——像是句口诀。": "A line of small writing on the back: “Death first, then life; only then, return.” It reads like a verse.",
  "价目表背面：「先死后生，方能归。」": "The back of the price list: “Death first, then life; only then, return.”",
  "残页：「先死后生，方能归。灯下之字，其序亦然。」": "The torn page: “Death first, then life; only then, return. The characters beneath the lamps go in the same order.”",
  "残页写着：先死后生，方能归。灯下之字，其序亦然。": "The torn page reads: Death first, then life; only then, return. The characters beneath the lamps go in the same order.",
  "三盏红灯都亮着，暖得像烛火。": "All three red lamps are lit, warm as candlelight.",
  "（口诀是「先死后生，方能归」……）": " (The verse: “Death first, then life; only then, return”…)",
  "（去墙角看看）": " (Look in the corner.)",
  "暗格里有一张底片，和一张字条：「我的脸丢了，帮我找回来。」": "In the niche: a negative, and a note: “I lost my face. Help me find it.”",
  "空暗格": "Empty niche",
  "暗格空了。": "The niche is empty.",
  "药水映着红光，很静。": "The developer reflects the red light, perfectly still.",
  "把底片放进去？先在背包里选中「底片·婚礼」。": "Put the negative in? Select “Negative · Wedding” in your bag first.",
  "已经显过影了。": "It's already been developed.",
  "把底片浸进药水……": "I lower the negative into the developer…",
  "（底片背面一行小字：「1937 年冬月，沈念慈出嫁前夜。」）": "(Small writing on the back of the negative: “The 11th month of 1937. Shen Nianci, the night before her wedding.”)",
  "大堂那面试衣镜，好像亮了一下。": "The dressing mirror in the lobby seemed to flash.",
  "抽屉里叠着一块干净的旧手帕。": "A clean old handkerchief lies folded in the drawer.",
  "抽屉空了。": "The drawer is empty.",
  "拿起火柴盒。指腹有点抖。": "I pick up the matchbox. My fingertips are trembling.",
  "火柴已经拿在手里了……在背包里。": "I already have the matches… they're in my bag.",
  "镜面的灰还在。背包里有块手帕——选中它再擦。": "The dust is still on the glass. There's a handkerchief in my bag; select it and wipe.",
  "镜面蒙着灰。也许找块干净的手帕……柜台下的抽屉？": "The glass is covered in dust. Maybe a clean handkerchief… the drawer under the counter?",
  "镜面擦亮了一些，映出的还是这间大堂。也许……还不到时候。": "The glass is a little clearer, but it still shows the lobby. Maybe… it isn't time yet.",
  "镜子里的新娘，慢慢转过头来看我。": "The bride in the mirror slowly turns her head to look at me.",
  "团扇上写着「冬月初七」。柜台边那口木箱，锁是四位数的。": "The fan reads 「冬月初七」: the 7th day of the 11th lunar month. The chest by the counter has a four-digit lock.",
  "箱子开着，里面已经空了。": "The chest is open and empty.",
  "四位数的密码锁。四位数字……线索还没找到。": "A four-digit combination lock. Four digits… I haven't found the clue yet.",
  "密码不对。团扇上写着「冬月初七」……冬月，是几月？": "Wrong code. The fan said 「冬月初七」: the 11th month, the 7th day…",
  "开着的箱": "Open chest",
  "木箱开了：一本日记、一盒胭脂、一支毛笔，还有一把小小的黄铜钥匙。挂钟「咔」地一响——{0}。": "The chest opens: a diary, a box of rouge, a brush, and a tiny brass key. The clock clicks: {0}.",
  "小抽屉开着，已经空了。": "The small drawer is open and empty.",
  "锁着。锁孔小小的——像是配那把黄铜钥匙的。": "Locked. A tiny keyhole, the right size for that brass key.",
  "这里好像还用不上钥匙。": "The key doesn't seem to be needed here yet.",
  "小抽屉已经开过了。": "The small drawer is already open.",
  "她自己划掉的名字。没有名字的人，该怎么回家？": "She struck out her own name. How does someone with no name find her way home?",
  "黄铜钥匙转了半圈，小抽屉开了。里面压着一页族谱。": "The brass key turns half a circle and the small drawer opens. Inside lies a page from a family register.",
  "木架空了。那张照片，在我手里。": "The stand is empty. The photo is in my hands.",
  "把照片夹上木架。新娘脸上一片空白……拿什么给她补上？": "I clip the photo to the stand. The bride's face is blank… what can I paint it with?",
  "还用不上这些。": "No use for these yet.",
  "要补脸，还缺：{0}。（木箱里也许有。）": "To paint her face I still need: {0}. (Maybe in the chest.)",
  "、": ", ",
  "选中了「毛笔」。再点背包里的婚礼照，在背面写字。": "Brush selected. Now tap the wedding photo in your bag to write on the back.",
  "选中了「婚礼照」。背面写着「沈念慈」。": "Wedding photo selected. On the back: “Shen Nianci”.",
  "选中了「婚礼照」。照片的背面还空着。": "Wedding photo selected. The back is still blank.",
  "还用不上。": "Not yet.",
  "照片背面已经写好了「沈念慈」。": "“Shen Nianci” is already written on the back.",
  "「沈念慈」。墨迹渗进纸里，再也擦不掉了。": "“Shen Nianci.” The ink sinks into the paper. It can never be wiped away.",
  "照片端端正正地挂在相框里。": "The photo hangs straight in its frame.",
  "墙上有个空相框，像在等一张照片。": "An empty frame on the wall, as if waiting for a photo. ",
  "铜香炉，炉灰冷了很久。烧给她……她就能走了吗？": "A bronze incense burner; the ash has been cold for a long time. If I burn it for her… can she go?",
  "现在烧东西，恐怕不妥。": "Burning anything now doesn't feel right.",
  "已经不需要烧什么了。": "Nothing needs burning any more.",
  "香炉冷着，没有火。": "The burner is cold. No fire.",
  "真的要烧吗？": "Burn it? Really?",
  "火柴收了回去。手心全是汗。": "I put the matches away. My palms are soaked.",
  "相框空着，像在等一张照片。": "The frame is empty, as if waiting for a photo.",
  "照片挂上去，又滑了下来。背面空着——没有名字，她认不得回来的路。": "I hang the photo and it slides back down. The back is blank: without a name, she can't find her way back.",
  "四位都拨好再开。": "Set all four digits first.",
  "大门": "Front door",
  "拉不开。门纹丝不动，锁孔里没有钥匙。": "It won't open. The door doesn't budge, and there's no key in the lock.",
  "窗户": "Window",
  "外面不是街道，是一片黑。街灯和行人全不见了。": "Outside isn't the street. Just black. The streetlights and the people are all gone.",
  "手机": "Phone",
  "没有信号。一格都没有。": "No signal. Not a single bar.",
  "挂钟": "Wall clock",
  "停在 {0}。秒针在抖，像是想走，又不敢走。": "Stopped at {0}. The second hand trembles, as if it wants to move and doesn't dare.",
  "妆容图": "Makeup scroll",
  "墙上一幅「新娘妆容图」，字迹娟秀。": "A “Bridal Makeup” scroll on the wall, in a delicate hand.",
  "全家福": "Family photo",
  "一张全家福，每个人的脸都模糊了，像被人用手指抹掉。正中间空着一个位置——像是少了一个人。": "A family portrait. Everyone's face is blurred, as if wiped away with a finger. There's an empty space in the middle, as if someone is missing.",
  "相框": "Frame",
  "柜台": "Counter",
  "老式木柜台，台面擦得很亮。": "An old wooden counter, polished bright.",
  "价目表": "Price list",
  "一张发黄的价目表钉在柜台侧。": "A yellowed price list pinned to the side of the counter.",
  "抽屉": "Drawer",
  "柜台下的抽屉半开着。": "The drawer under the counter is half open.",
  "小抽屉": "Small drawer",
  "一个小抽屉，锁着。": "A small drawer. Locked.",
  "试衣镜": "Mirror",
  "镜面蒙着一层灰，照不清人。": "The glass is covered in dust; it shows no one clearly.",
  "供桌": "Altar",
  "供桌上一应俱全，香炉、烛台、砚墨。": "The offering table has everything: incense burner, candlesticks, inkstone.",
  "香炉": "Incense burner",
  "铜香炉，炉灰冷了很久。": "A bronze incense burner. The ash has been cold for a long time.",
  "供桌角上有一盒火柴。": "A box of matches on the corner of the altar.",
  "木箱": "Chest",
  "一口樟木箱，铜扣上挂着四位数的密码锁。": "A camphor-wood chest. A four-digit combination lock hangs from its brass clasp.",
  "暗房门": "Darkroom door",
  "虚掩着，里面透出红光。": "Ajar. Red light seeps out.",
  "灯·生": "Lamp · 生",
  "红灯下刻着一个字：生。": "A character is carved under the red lamp: 生, “life”.",
  "灯·死": "Lamp · 死",
  "红灯下刻着一个字：死。": "A character is carved under the red lamp: 死, “death”.",
  "灯·归": "Lamp · 归",
  "红灯下刻着一个字：归。": "A character is carved under the red lamp: 归, “return”.",
  "残页": "Torn page",
  "墙上贴着一页残破的口诀。": "A torn page with a verse is pinned to the wall.",
  "照片架": "Photo stand",
  "一个空木架，夹照片晾干用的。": "An empty wooden rack for drying photos.",
  "显影盘": "Developing tray",
  "盘里的药水很静，映着头顶的红。": "The developer in the tray is perfectly still, reflecting the red above.",
  "暗格": "Loose brick",
  "墙上有块砖的缝比别处宽。": "One brick in the wall has a wider gap than the rest.",
  "回大堂": "To the lobby",
  "回到大堂去。": "Back to the lobby.",
  "大 堂": "Lobby",
  "暗 房": "Darkroom",
  "挂钟「咔」地一响——{0}。": "The clock clicks: {0}.",
  "林晓月": "Lin Xiaoyue",
  "沈念慈": "Shen Nianci",
  "陈教授": "Prof. Chen",
  "显影 · 时光照相馆": "Xianying · The Time Photo Studio",
  "请把手机竖过来": "Please turn your phone upright",
  "本作为竖屏设计": "This game is designed for portrait",
  "大堂": "Lobby",
  "显影": "Xianying",
  "中式民俗恐怖解谜": "A Chinese folk-horror puzzle",
  "轻点开始": "Tap to begin",
  "建议戴耳机 · 右上角 ⚙ 设置语言与声音": "Headphones recommended · ⚙ top right for language and sound",
  "放下手机": "Put the phone down",
  "进入照相馆": "Enter the studio",
  "轻点跳过": "Tap to skip",
  "轻点任意处返回": "Tap anywhere to go back",
  "直接打开": "Just open it",
  "合上": "Close",
  "上一页": "Prev",
  "下一页": "Next",
  "镜子里映出的不是大堂，是 1937 年的婚礼。": "The mirror doesn't show the lobby. It shows a wedding in 1937.",
  "新娘手中的团扇，扇面上写着：「冬月初七」。": "On the round fan in the bride's hand: 「冬月初七」, the 7th day of the 11th lunar month.",
  "移开目光": "Look away",
  "木箱 · 四位密码锁": "Chest · Four-digit lock",
  "上下拨动转轮": "Swipe the wheels up or down",
  "拉开锁扣": "Pull the latch",
  "退": "Del",
  "开": "Open",
  "先不开了": "Not now",
  "婚礼照 · 新娘还没有脸": "Wedding photo · The bride has no face yet",
  "眉": "Brows",
  "眼": "Eyes",
  "唇": "Lips",
  "蘸上胭脂，一笔一笔补。先后，妆容图上写着（线索本里能再看）。": "Dip the brush in rouge and paint stroke by stroke. The order is on the makeup scroll (you can reread it in the clue book).",
  "先放下": "Put it down",
  "在照片背面，写下一个名字": "On the back of the photo, write a name",
  "笔尖悬着，墨要落了。写下去，就擦不掉了。": "The brush hovers; the ink is about to fall. Once written, it can't be wiped away.",
  "先不写": "Not yet",
  "是": "Yes",
  "再想想": "Think again",
  "照相馆大堂": "Photo studio lobby",
  "暗房": "Darkroom",
  "挂钟 · 午夜 12 点前离开": "Clock · get out before midnight",
  "背包": "Bag",
  "背包物品": "Bag items",
  "显影 · 时光照相馆，轻点开始": "Xianying · The Time Photo Studio. Tap to begin",
  "继续": "Continue",
  "镜中 1937 年的婚礼": "A 1937 wedding in the mirror",
  "密码转轮": "Combination wheels",
  "设置": "Settings",
  "语言": "Language",
  "声音": "Sound",
  "开启": "On",
  "关闭": "Off",
  "完成": "Done",
  "切换语言会重新开始游戏。": "Switching language restarts the game.",
  "切换并重新开始": "Switch and restart",
  "替身": "Substitute",
  "自己的名字": "own name",
  "语言 · Language": "Language"
} /* @@END@@ */;

/** 译文缺失记录（测试用）/ keys with no translation, for tests */
const I18N_MISSING = new Set();

/** 取译文；{0}{1} 换成参数 / translate, then fill {0} {1} */
function T(zh) {
  let s = zh;
  if (LANG === 'en') {
    if (Object.prototype.hasOwnProperty.call(EN, zh)) s = EN[zh];
    else I18N_MISSING.add(zh);
  }
  for (let i = 1; i < arguments.length; i++) s = s.split('{' + (i - 1) + '}').join(arguments[i]);
  return s;
}

/** 灯下刻字的英文小注 / English glosses under the lamp glyphs */
const GLYPH_EN = { '生': 'Life', '死': 'Death', '归': 'Return' };

/** 写名字三选一：保留汉字，英文加拼音（只给婚后称呼加释义）/ name choices keep the hanzi */
const NAME_EN = {
  'name-lin': ['Lin Xiaoyue', '(your name)'],
  'name-lu': ['Lu Shen-shi', '(Mrs Lu, née Shen)'],
  'name-shen': ['Shen Nianci', '']
};

const I18n = {
  /** 这些地方的中文是画面的一部分，不翻 / in-world Chinese that stays */
  KEEP: '.ts-word, .title-seal, .ts-sign, .game-title, .name-choice, .hs-glyph, .lang-choice',

  /** 把页面上写死的中文换成英文 / translate the static HTML */
  applyDOM(root) {
    if (LANG !== 'en' || typeof document === 'undefined' || !document.createTreeWalker) return;
    root = root || document.body;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) nodes.push(n);
    for (const n of nodes) {
      const raw = n.nodeValue, key = raw.trim();
      if (!key || !/[\u3400-\u9fff]/.test(key)) continue;
      if (n.parentElement && n.parentElement.closest(I18n.KEEP)) continue;
      if (Object.prototype.hasOwnProperty.call(EN, key)) n.nodeValue = raw.replace(key, EN[key]);
      else I18N_MISSING.add(key);
    }
    for (const el of root.querySelectorAll('[title], [aria-label], [alt]')) {
      for (const a of ['title', 'aria-label', 'alt']) {
        const v = el.getAttribute(a);
        if (v && /[\u3400-\u9fff]/.test(v) && Object.prototype.hasOwnProperty.call(EN, v)) el.setAttribute(a, EN[v]);
      }
    }
    // 名字选项：汉字 + 拼音 / name choices: hanzi + pinyin
    for (const id of Object.keys(NAME_EN)) {
      const b = document.getElementById(id);
      if (b && !b.querySelector('.name-en')) {
        const [py, gloss] = NAME_EN[id];
        b.insertAdjacentHTML('beforeend', '<span class="name-en">' + py + (gloss ? '<i>' + gloss + '</i>' : '') + '</span>');
      }
    }
    document.title = EN['显影 · 时光照相馆'] || document.title;
  },

  /** 切换语言：记下来并重新载入 / switch language: remember it and reload */
  set(lang) {
    try { localStorage.setItem('xy-lang', lang); } catch (e) {}
    location.reload();
  }
};

// 脚本在 body 末尾加载，DOM 已经在了：立即翻译，避免先闪中文
// scripts load at the end of <body>, so translate now to avoid a flash of Chinese
if (typeof document !== 'undefined' && document.body && document.documentElement) {
  I18n.applyDOM();
  document.documentElement.classList.remove('i18n-pending');
}
