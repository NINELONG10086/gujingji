# 第三回「李府夜阁」素材 · AI 提示词清单（原第二回）

对应概念提案：[level-2-concept.md](level-2-concept.md)。  
编号说明：本文件沿用旧三回时期的文件名；李府现为五回结构中的第三回。  
本清单只包含已确认的**单场景最小可行版**所需 7 张 P0 素材；序幕厅堂与李敬慎、赵丹暂不生成。背景音乐先复用第一关 `bgmusic.mp3`，无需出图或出曲。

**交付状态（2026-12）**：7 张素材已交付并接入第二关。实际交付为：背景 `lifu-attic.png` 1344×756；三女初始为 832×1248，经抠图裁切后 `public/assets/objects/` 下的尺寸分别为 573×1066、471×1088、407×1062；三只精怪初始为 1152×864，裁切后分别为 618×722、1005×520、961×644。灰底原图、完整抠图与裁切记录保存在 `art-source/level-2/`。下文保留生成时的推荐规格、提示词与验收标准，供重绘或后续回目参考。

| 优先级 | 目标文件 | 用途 | 最终规格 |
| --- | --- | --- | --- |
| P0 | `public/assets/backgrounds/lifu-attic.png` | 李府阁子主场景 | 16:9，1672×941，不透明 PNG |
| P0 | `public/assets/objects/li-daughter-1.png` | 大姐（全身立姿） | 2:3，832×1248，透明 PNG |
| P0 | `public/assets/objects/li-daughter-2.png` | 二姐（全身立姿） | 2:3，832×1248，透明 PNG |
| P0 | `public/assets/objects/li-daughter-3.png` | 小妹（全身立姿） | 2:3，832×1248，透明 PNG |
| P0 | `public/assets/objects/spirit-gecko.png` | 守宫镜中显形 | 1:1，1024×1024，透明 PNG |
| P0 | `public/assets/objects/spirit-weasel.png` | 鼠狼镜中显形 | 1:1，1024×1024，透明 PNG |
| P0 | `public/assets/objects/spirit-rat.png` | 硕鼠镜中显形 | 1:1，1024×1024，透明 PNG |

## 0. 先读：这次最重要的不是单张好看，而是「看起来像同一关」

### 0.1 背景的风格锁定

- **必须导入第一关背景**：`public/assets/backgrounds/songshan-hall.png`（即原 `picture/no1.png`）作为**唯一风格参考图**。
- 导入方式是「风格参考 / Style Reference / IP-Adapter style」，不是让新图照抄构图。请特别告诉模型：**只继承笔触、色调、光照逻辑、材质颗粒、暗角、细节密度；不要继承石堂的佛像浮雕、供桌、香炉、石灯笼、山门和门窗布局**。如果工具同时提供「内容参考 / 结构参考」，只开风格，不要开构图或边缘控制。
- 第一关背景是 1672×941、16:9、低照度、冷灰青环境 + 暖琥珀灯光、墨黑炭灰与旧纸色。第二关也要在这套色彩和笔触里，不能出现更亮的日光、鲜艳的红色或紫色、明显的 3D 渲染感。如果出图偏亮、偏鲜艳，先提高参考图的风格权重，再考虑改词。
- **不要只让模型抄第一关的石堂结构**；第二关需要的是**新的室内构图**。可以保留参考图的「暗部层次、旧墙质感、木质与石材的磨损、灯光只点亮少量区域」这些手法，但家具、窗、床、茶桌、梳妆台都要重新布置。
- 建议生成至少 3–4 个版本，选一张在缩略图下仍能看出阁子布局、放大后笔触接近第一关的图。不要只挑第一张「看起来精细」的。

### 0.2 人物与精怪的参考图

- **三女**：把 `public/assets/objects/visitor-shan.png` 和/或 `visitor-mao.png` 作为**画风参考**，只参考水墨笔触、纸本质感、低照度、暖右冷左的光向、透明抠图方式；**不要参考他们的年龄、脸、老年男性特征和衣服**。
- **三女的姐妹一致性**：先出大姐 `li-daughter-1.png`，满意后把大姐的成品作为二姐、小妹的**风格 / 角色设计参考**，强调「同一家族的年轻女子，但发型、衣色、姿态不同」，不要把三张生成同一张脸。
- **三只精怪**：把 `visitor-shan-awake.png` 和/或 `visitor-mao-awake.png` 作为**显形风格参考**，只参考墨影边缘、冷白光、半凝实、纸本特效的质感；不要参考白猿或老龟的形体。三只精怪尽量在同一批、同一模型设置下生成，统一冷光色与墨烟密度。
- 所有人物、精怪都按概念提案做 2:3 或 1:1 的透明底；不要带房间、地面、墙面、家具。若模型不支持透明底，先用**纯色均匀的中性灰背景**生成，再统一抠图；不要用白底、黑底、棋盘格或带场景的图，后期很容易留边。
- 所有出图都不要有文字、题跋、印章、水印、AI 标识、UI、边框、拼图格。

### 0.3 画幅与构图约定

- 背景：16:9，按 1672×941 交付；先按更高分辨率生成再缩到该尺寸也可以。
- 三女：832×1248（2:3），全身从头顶到脚底完整入画，头脚都留少量空白；脚底不贴边，方便统一缩放。
- 精怪：1024×1024（1:1），主体居中，四周留空；守宫偏竖向，鼠狼与硕鼠偏横向，但都用相同方形画幅。
- 三女都是**全身立姿**，不画座椅、床、茶桌、茶盏等家具和道具；二姐的「让茶」通过空手抬起的手势表现，不画茶杯。
- 精怪也不画墙、壁孔、地面或木屑；它们会由程序叠在东墙的指定位置。

---

## 1. 背景：李府阁子 · 夜

**目标文件**：`public/assets/backgrounds/lifu-attic.png`  
**参考图**：`public/assets/backgrounds/songshan-hall.png`（必须导入，仅作风格参考）  
**画面功能**：夜景主场景，同时承载东窗、茶桌、东墙三孔、梳妆台、床榻五类调查点。  
**构图目标**：床在左、茶桌在中前、梳妆台在右、东窗与三孔在东墙（背景墙）。不要画人、动物、神怪。

### 中文提示词

```text
请严格以随附的第一关背景图（嵩山石堂，songshan-hall.png）作为唯一画风参考：沿用它的2D手绘水墨志怪质感、干湿笔触、旧纸与木石颗粒、低饱和的墨黑/炭灰/灰青/暗褐色调、冷灰青阴影与暖琥珀灯光的对比、暗角、细节密度和完成度。不要沿用参考图的石堂构图、佛像浮雕、供桌、香炉、石灯笼、山门或门窗布置；请重新绘制一间李府阁子内室。

16:9横版中国古代志怪水墨风2D游戏场景底图，夜晚一更，丰城县李府阁子内室，平视机位，正对东墙。室内无人、无动物、无神怪、无文字。老式木构宅邸的闺阁：深色旧木梁柱与地板、灰旧剥落的粉墙、空气里微微的尘意，安静、暧昧、略带不安。房间陈设如下：
- 画面左侧是一张深色木制架子床，褪色的藕荷色床帐半垂，被褥凌乱而空着，床前地面保持清爽；
- 中间前景是一张低矮旧木茶桌，桌上一把小茶壶和三只并排的素色茶盏，桌边有几只空矮凳，茶桌周围留出可站人的空地；
- 右侧是一张旧木梳妆台，台面有反扣的圆铜镜、打开的胭脂盒、木梳和几支素银发簪，一盏小小的油灯燃着将尽的暖黄火苗；
- 正对镜头的东墙上半部偏左是一扇传统木格窗，窗纸微破；窗格左下方的四根细木棂已被刻断，用浅色新木条从内侧虚支回原位，略有错位，可从缝隙翻入；窗外透进冷灰蓝月色，在墙面和地面上投下模糊格影；
- 东墙右侧、窗边的剥落墙皮之间，从上到下有三个大小不一的不规则暗孔：高处一个靠近窗框上沿，中段一个约在窗台高度，低处一个靠近墙脚；三孔半藏在墙皮残片后，不发光、不显眼；
- 东墙左侧到床头之间可有少量褪色的水墨山水墙皮残迹或旧绢挂画，无人物、无题字、无印章。

光线：整体低照度、暗调，唯一暖光来自右侧梳妆台的油灯，与左侧窗外透入的冷灰蓝月色形成冷暖对比；暗部有层次，重点物件可辨，不要过曝、不要白亮日景、不要霓虹。墨黑、炭灰、灰青、暗褐与旧纸色为主，低饱和；2D手绘厚涂水墨与细线结合，笔触和颗粒感与参考图一致；画面中心细节清晰，四角轻微压暗。没有现代物品，没有西方家具，没有日本和室或障子门，没有佛像，没有文字。
```

### English Prompt

```text
Strictly use the attached first-level background (songshan-hall.png) as the ONLY style reference: match its 2D hand-painted ink-wash Chinese folk-horror rendering, dry and wet brushwork, aged paper, wood and stone grain, low-saturation palette of ink black, charcoal, slate grey and dark brown, cold grey-blue shadows against warm amber lamplight, vignette, detail density and overall finish. Do NOT copy the stone-hall layout, Buddha relief, offering table, incense burner, stone lantern, mountain gate or window arrangement from the reference; create a new chamber in Li Manor instead.

16:9 widescreen Chinese dark-fantasy ink-wash 2D game background, night, first watch, an upper-floor chamber in Li Manor, Fengcheng County, eye-level camera facing the east wall, empty room, no people, no animals, no spirits, no text. An old timber mansion boudoir: dark aged wooden beams, posts and floorboards, flaking grey plaster walls, faint dust in the air, quiet, intimate and slightly uneasy. Layout:
- on the left, a dark wooden canopy bed with faded dusty-rose curtains half drawn, rumpled but empty bedding; keep the floor in front of it clear;
- in the center foreground, a low old wooden tea table with a small teapot and exactly three plain tea cups set side by side, a few empty low stools, clear floor around the table;
- on the right, an old wooden dressing table with a round bronze mirror lying face-down, opened rouge boxes, a wooden comb, several plain silver hairpins, and a small oil lamp burning with a low dying warm flame;
- on the east wall facing the viewer, upper center-left, a traditional Chinese wooden lattice window with torn paper; four slender vertical lattice bars in its lower-left section have been cut through and propped back in place with pale fresh wooden strips, slightly askew, leaving a narrow gap big enough to slip through; cold grey-blue moonlight enters from outside and casts soft lattice shadows on wall and floor;
- on the east wall to the right of the window, among peeling plaster, three irregular dark holes of different sizes are arranged vertically: one high near the top of the window frame, one at middle height around the window sill, one low near the floor; all three are half hidden behind flakes of plaster, not glowing, not obvious;
- between the bed and the window, optional remnants of a faded ink landscape on the plaster or an old silk hanging, with no figures, no writing, no seals.

Lighting: low-key, dark overall, the only warm light comes from the small oil lamp on the right dressing table, contrasting with the cold grey-blue moonlight entering through the window on the left; shadows retain detail, key objects remain readable, no overexposure, no bright daylight, no neon. Dominant palette of ink black, charcoal, slate grey, aged wood brown and paper tones, low saturation; 2D hand-painted painterly ink-wash combined with fine linework, brushwork and grain matching the style reference; crisp detail in the center, gentle dark vignette in the corners. No modern objects, no Western furniture, no Japanese tatami or shoji room, no Buddha statue, no text, no watermarks.
```

### 负面提示词（背景）

```text
people, person, woman, man, child, face, hands, figures, animals, rat, mouse, weasel, gecko, lizard, ghost, demon, monster, statue, Buddha, Buddha relief, shrine, offering table, incense burner, stone lantern, mountain gate, altar, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, HUD, border, frame, puzzle grid, modern furniture, electric light, light bulb, neon, bright daylight, sunlight, overexposed, blown highlights, HDR, high saturation, vivid red, vivid purple, glossy, plastic, 3D render, CGI, photograph, realistic photo, cartoon, anime, chibi, flat vector, cluttered composition, cropped key props, extra windows, copied stone-hall layout
```

> 重点检查：「四根窗棂被刻断、木条虚支」「三只茶盏」「三处壁孔」「油灯与冷月光一右一左」。这些结构模型最容易漏，如果主体气氛对了但细节错了，优先用局部重绘（inpaint）补，不要整张重抽。

---

## 2. 大姐：对空发问

**目标文件**：`public/assets/objects/li-daughter-1.png`  
**参考图**：先参考 `visitor-shan.png` 的画风；大姐确定后，可作为二姐、小妹的角色参考。  
**提示**：她不是主角，也不是妖怪；重点是「神情恍惚、像在跟看不见的人说话」。右手向空处伸出，左手自然垂落。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位年轻的中国古代闺秀（三姐妹中的大姐）。她高挑清瘦，鹅蛋脸，眉眼清秀，肤色偏白，神情安静恍惚，眼神空茫地望着画面右侧的空处，嘴唇微启，仿佛正对看不见的人说话。乌发挽成高髻，插一支素银簪，鬓边垂两缕细发；穿低饱和的藕荷色交领短襦，内衬月白，长裙垂地，臂间绕着一条灰青薄披帛；衣料陈旧素净，不华丽。身体略向画面右侧转，右手轻抬、掌心半开向空处伸去，左手自然垂在身侧。半写实比例，墨黑、炭灰、灰青与旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖琥珀色灯火轮廓光，左侧冷灰青环境补光，低照度暗调，衣褶细致；神情恍惚、安静，略带志怪气息，不是妖怪。从头顶到脚底完整入画，人物居中，脚底留约6%空白；纯色均匀的中性灰背景，人物孤立，无场景、无地面、无家具、无投影、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of a young woman of an ancient Chinese noble household, the eldest of three sisters. Tall and slender, oval face, delicate features, pale skin, calm and absent expression, unfocused eyes staring at empty air toward the right side of the frame, lips slightly parted as if speaking to someone invisible. Dark hair in a high chignon with one plain silver hairpin, two fine strands falling beside her cheeks; she wears a faded dusty-rose crossed-collar short jacket over a moon-white inner garment, a long floor-length skirt and a thin slate-grey shawl draped over her arms; modest, worn, understated silk. Body turned slightly toward the right side of the frame, right hand gently raised with an open palm reaching toward empty air, left hand hanging naturally at her side. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, dusty rose and aged paper tones, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber rim light from the right, cool grey-slate ambient fill from the left, detailed cloth folds, quiet uncanny mood, not a monster. Full figure from head to toe, centered, about 6% empty space beneath the feet; isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no cast shadow, no props, no text, no watermark.
```

---

## 3. 二姐：留客的茶

**目标文件**：`public/assets/objects/li-daughter-2.png`  
**参考图**：以大姐成品作为画风与人物设计参考（只借用笔触与姐妹相似度，不要复制脸和衣服）。  
**提示**：空手向空席让茶，不要画茶杯、茶桌或椅子；温婉里带一点不自然的恍惚。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位年轻的中国古代闺秀（三姐妹中的二姐）。身量纤秀，鹅蛋脸，眉目清秀，肤色偏白，神情恍惚而温婉，眼神空茫地望着画面右侧的空处，唇角有一丝不自然的浅笑，仿佛正招待一位看不见的客人。乌发绾成低髻，插一支青玉簪，耳边留一小缕碎发；穿低饱和的青绿色交领短襦，内衬米白，浅灰绿长裙，肩臂绕一条淡青披帛。身体略向画面右侧转，右手在身前轻轻抬起、掌心向上，像正向空席让茶；左手轻扶袖口，收在身侧。半写实比例，墨黑、炭灰、灰青与旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖琥珀色灯火轮廓光，左侧冷灰青环境补光，低照度暗调，衣褶细致；神情恍惚、安静，略带志怪气息，不是妖怪。从头顶到脚底完整入画，人物居中，脚底留约6%空白；纯色均匀的中性灰背景，人物孤立，无场景、无地面、无家具、无投影、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of a young woman of an ancient Chinese noble household, the second of three sisters. Slender and graceful, oval face, delicate features, pale skin, calm and absent expression, unfocused eyes fixed on empty air toward the right side of the frame, a faint unnatural smile as if she is politely offering something to an invisible guest. Dark hair in a low chignon with one green jade hairpin, a short loose strand beside her ear; she wears a muted celadon-green crossed-collar short jacket over a cream inner garment, a pale grey-green floor-length skirt and a light celadon shawl over her arms. Body turned slightly toward the right side of the frame, right hand gently lifted in front of her at waist level with the palm turned upward, as if offering tea to an empty seat; left hand lightly holding her sleeve near her side. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, celadon and aged paper tones, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber rim light from the right, cool grey-slate ambient fill from the left, detailed cloth folds, quiet uncanny mood, not a monster. Full figure from head to toe, centered, about 6% empty space beneath the feet; isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no cast shadow, no props, no text, no watermark.
```

---

## 4. 小妹：倦极的抱怨

**目标文件**：`public/assets/objects/li-daughter-3.png`  
**参考图**：以大姐成品作为画风与人物设计参考；强调「三姐妹里最娇小、最困倦」。  
**提示**：双手拢袖或抱臂、双肩微缩，不画床、凳子、被褥或玩具；不要幼态化到儿童比例。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位年轻的中国古代闺秀（三姐妹中最小的一位）。身量娇小，脸型略圆，眉目清秀，肤色偏白，半睁半闭的眼睛，神情困倦、迷离、带着一点怯意，仿佛被吵得倦极；身体略向画面右侧转，头微微低垂。乌发梳成简单的双髻，系浅色素带，鬓边垂两缕碎发；穿低饱和的鹅黄和米杏色交领短襦，内衬白，浅杏色长裙，臂间绕着淡米色薄披帛。双肩微缩，双臂拢在袖中抱在身前，姿态拘谨而疲倦。半写实比例，墨黑、炭灰、灰青与旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖琥珀色灯火轮廓光，左侧冷灰青环境补光，低照度暗调，衣褶细致；神情困倦、安静，略带志怪气息，不是妖怪。从头顶到脚底完整入画，人物居中，脚底留约6%空白；纯色均匀的中性灰背景，人物孤立，无场景、无地面、无家具、无投影、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of a young woman of an ancient Chinese noble household, the youngest of three sisters. Petite and delicate, a slightly rounder oval face, fine features, pale skin, half-closed sleepy eyes, an exhausted, dazed and slightly timid expression, as if worn out by something she cannot see; body turned slightly toward the right side of the frame, head slightly lowered. Dark hair in simple twin buns tied with pale ribbon, two fine strands falling beside her cheeks; she wears a muted apricot-yellow and cream crossed-collar short jacket over a white inner garment, a pale apricot floor-length skirt and a thin cream shawl over her arms. Shoulders drawn in, both arms tucked into her sleeves and held close in front of her, a reserved, tired posture. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, apricot and aged paper tones, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber rim light from the right, cool grey-slate ambient fill from the left, detailed cloth folds, quiet uncanny mood, not a monster. Full figure from head to toe, centered, about 6% empty space beneath the feet; isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no cast shadow, no props, no text, no watermark.
```

---

## 5. 守宫：高处的影子

**目标文件**：`public/assets/objects/spirit-gecko.png`  
**参考图**：`visitor-shan-awake.png` 和/或 `visitor-mao-awake.png`（只参考墨影、冷光与飞白笔触）。  
**提示**：呈贴壁攀伏姿态，但不画墙面、壁孔或阴影；四足张开、尾巴细长微卷，轮廓必须能一眼认出是守宫。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，一只被古镜照出的守宫（壁虎）灵影：呈贴壁攀伏的姿态，身体扁平，四足向四周张开，趾端分叉，尾巴细长向下微卷，尖头微微抬起；通体半透明，鳞片泛着冷白微光；形体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，像照在墙上的一道影子，而不是完整写实的动物。冷白、淡蓝与极淡的蓝紫色镜光从轮廓和体内透出；整体以墨黑、冷灰和冰蓝为主，低饱和。主体居中，约占画面高度七成，四周留空；2D手绘游戏特效贴图，纸本质感，安静而略带志怪气息。纯色均匀的中性灰背景，没有墙、没有地面、没有场景、没有家具、没有道具、没有文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, spectral form of a gecko revealed by a magic mirror: a wall-clinging pose shown without any wall, flat body, four legs splayed outward with spread toes, long slender tail curling slightly downward, pointed head lifted a little; semi-transparent body, scales glimmering with cold white light; only half-solid, its edges dissolving into dry-brush strokes, drifting ink smoke and fine cold sparks, like a shadow cast on a wall rather than a fully rendered animal. Cold white, pale blue and a faint touch of blue-violet mirror glow bleeding from the rim and within; low-saturation palette of ink black, cold grey and ice blue. Centered subject, about 70% of the canvas height, clear margin on all sides; 2D hand-painted game VFX overlay, rough paper texture, quiet eerie folk-horror atmosphere. Isolated on a flat uniform neutral medium-gray background, no wall, no floor, no scenery, no furniture, no props, no text.
```

---

## 6. 鼠狼：壁中的影子

**目标文件**：`public/assets/objects/spirit-weasel.png`  
**参考图**：显形参考同上。  
**提示**：身形细长、前半身探出、后半身融进墨影；鼠狼（黄鼬）的尖吻、小圆耳、细长颈和粗尾要清楚，不要画成狐狸或猫。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，一只被古镜照出的鼠狼（黄鼬）灵影：身形细长，前半身向前探出，尖吻、小圆耳、细长的脖子，前爪搭在身前，后半身隐入墨影之中，粗长的尾巴垂在身后；眼睛在暗处亮了一瞬，神情警觉而狡黠；通体半透明，毛皮与身体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，像照在墙上的影子，而不是完整写实的动物。冷白、淡蓝与极淡的蓝紫色镜光从轮廓和体内透出；整体以墨黑、冷灰、暗褐和冰蓝为主，低饱和。主体居中，横向约占画面宽度的七成，四周留空；2D手绘游戏特效贴图，纸本质感，安静而略带志怪气息。纯色均匀的中性灰背景，没有墙、没有壁孔、没有地面、没有场景、没有家具、没有道具、没有文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, spectral form of a weasel (yellow weasel) revealed by a magic mirror: long slender body leaning forward out of the darkness, pointed snout, small round ears, long neck, front paws resting in front of it, hindquarters dissolving into ink shadow, thick long tail trailing behind; its eyes glint for an instant, wary and sly; semi-transparent, only half-solid, fur and body edges dissolving into dry-brush strokes, drifting ink smoke and fine cold sparks, like a shadow cast on a wall rather than a fully rendered animal. Cold white, pale blue and a faint touch of blue-violet mirror glow bleeding from the rim and within; low-saturation palette of ink black, cold grey, dark brown and ice blue. Centered subject, about 70% of the canvas width, clear margin on all sides; 2D hand-painted game VFX overlay, rough paper texture, quiet eerie folk-horror atmosphere. Isolated on a flat uniform neutral medium-gray background, no wall, no hole, no floor, no scenery, no furniture, no props, no text.
```

---

## 7. 硕鼠：墙脚的影子

**目标文件**：`public/assets/objects/spirit-rat.png`  
**参考图**：显形参考同上。  
**提示**：肥硕低伏、圆厚身体、长尾盘在身后、门齿外露；仍是半凝实墨影，不是自然史插图，也不要画成可爱仓鼠。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，一只被古镜照出的硕鼠灵影：体型肥硕低伏，圆厚的身体伏在墙脚，毛皮灰褐粗糙，尖吻、小圆耳，门齿外露，长尾盘在身后，前爪伏地；身体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，像照在墙脚的一道影子，而不是完整写实的动物。冷白、淡蓝与极淡的蓝紫色镜光从轮廓和体内透出；整体以墨黑、冷灰、暗褐和冰蓝为主，低饱和。主体居中，横向约占画面宽度的七成，四周留空；2D手绘游戏特效贴图，纸本质感，安静而略带志怪气息。纯色均匀的中性灰背景，没有墙、没有壁孔、没有地面、没有场景、没有家具、没有道具、没有文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, spectral form of a large rat revealed by a magic mirror: heavy and low crouched at the base of an unseen wall, rounded body, coarse dark grey-brown fur, pointed snout, small round ears, exposed incisors, long tail curled behind it, front paws on the ground; only half-solid, its edges dissolving into dry-brush strokes, drifting ink smoke and fine cold sparks, like a shadow cast at the foot of a wall rather than a fully rendered animal. Cold white, pale blue and a faint touch of blue-violet mirror glow bleeding from the rim and within; low-saturation palette of ink black, cold grey, dark brown and ice blue. Centered subject, about 70% of the canvas width, clear margin on all sides; 2D hand-painted game VFX overlay, rough paper texture, quiet eerie folk-horror atmosphere. Isolated on a flat uniform neutral medium-gray background, no wall, no hole, no floor, no scenery, no furniture, no props, no text.
```

---

## 8. 通用负面提示词

### 背景

```text
people, person, woman, man, child, face, hands, figures, animals, rat, mouse, weasel, gecko, lizard, ghost, demon, monster, statue, Buddha, Buddha relief, shrine, offering table, incense burner, stone lantern, mountain gate, altar, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, HUD, border, frame, puzzle grid, modern furniture, electric light, light bulb, neon, bright daylight, sunlight, overexposed, blown highlights, HDR, high saturation, vivid red, vivid purple, glossy, plastic, 3D render, CGI, photograph, realistic photo, cartoon, anime, chibi, flat vector, cluttered composition, cropped key props, extra windows, copied stone-hall layout
```

### 三女通用负面提示词

```text
text, watermark, signature, logo, UI, border, frame, complex background, scenery, room, temple, floor, furniture, chair, stool, table, bed, teapot, teacup, props, ground shadow, multiple people, two characters, extra people, animal ears, tail, scales, fur, monster, demon, ghost, corpse, blood, gore, zombie, possessed, heavy makeup, modern clothing, glasses, hat, kimono, Japanese clothing, Qing dynasty clothing, bright saturated colors, neon, glossy, 3D render, CGI, plastic texture, anime, cartoon, chibi, simple flat vector, cropped head, cropped feet, extra limbs, deformed hands, extra fingers, fused fingers, overexposed, harsh flash, HDR, photo
```

### 精怪通用负面提示词

```text
gore, corpse, blood, photorealistic animal, natural history illustration, fully rendered monster, roaring, sharp fangs, violent expression, cute, cartoon, anime, chibi, hamster, fox, cat, 3D render, plastic texture, bright saturated colors, neon, complex background, room, wall, hole, brick, plaster, floor, ground, props, text, watermark, logo, UI, border, extra limbs, extra toes, duplicate body, cropped head, cropped tail, human face, modern clothes, overexposed, white background, black background, checkerboard
```

---

## 9. 出图顺序建议

1. **背景**：先出 `lifu-attic.png`，满意后再继续人物。背景一旦定稿，三女与三精怪都拿它作冷光/暖光色温参照。
2. **大姐**：先出 `li-daughter-1.png`；确认画风、比例、光向与第一关 Visitor 贴图一致。
3. **二姐、小妹**：用大姐作画风与人物设计参考，分别调整衣色、发型和手势；三张放在一起检查身高、比例、清晰度和抠图边缘。
4. **精怪**：用第一关显形图作参考，一次生成三只的候选再挑选；保持冷光颜色和墨烟密度一致。守宫高度最大，鼠狼横向最长，硕鼠最圆厚。
5. 每张图都保留一份**未压缩原图**，以及抠好的透明 PNG；文件名、画幅、脚底/中心位置按上表执行。

### 出图时最容易翻车的点

- 背景被参考图带偏，长出石堂的佛像、供桌、香炉、石灯笼，或把佛像浮雕搬进阁子；
- 背景里多出人物、动物、鬼影、文字、题字或印章；
- 窗棂只画成完整窗格，并没有「四根被刻断、木条虚支」；
- 三只茶盏数量不对；东墙三孔丢失或看不清；油灯过亮把夜景变成日景；
- 人物带椅子、床、桌、被褥，或二姐手里真的端着茶盏；
- 三女年龄/画风/光照不统一，或其中一个提前变成妖怪；
- 精怪画成自然史插图、卡通仓鼠或写实动物照片；或精怪把墙和壁孔一起画入画面，后期无法叠放到东墙上；
- 透明底没抠干净，边缘有灰边、白边或棋盘格。

---

## 10. 交付验收清单

- [ ] **背景**与第一关 `songshan-hall.png` 并排缩放对比：笔触、纸本质感、墨色/灰青基调、暖琥珀 vs 冷月蓝的光照、暗角、细节密度看起来来自同一套美术；不是 3D、照片、动漫或高饱和国潮插画。
- [ ] 背景是全新的李府阁子构图，没有复制石堂的佛像浮雕、供桌、香炉、石灯笼、山门；但保留同样的水墨志怪气质。
- [ ] 背景为 1672×941（或可按该比例无损缩放），无人、无动物、无神怪、无文字、无 UI。
- [ ] 背景能辨认：四棂已断且用木条虚支的东窗、三只茶盏与茶壶、东墙高/中/低三个暗孔、梳妆台的铜镜/胭脂盒/油灯、架子床；人物站立区地面留空。
- [ ] 三女：832×1248 透明 PNG，全身从头顶到脚底完整，脚底约 6% 空白；画风、半写实比例、暖右冷左光向一致；三姐妹有相似但不同的脸/发型/衣色/姿态。
- [ ] 三女：没有兽耳、尾巴、鳞片、妖气妆容、血迹或恐怖变形；没有椅子、床、茶桌、茶盏等道具。
- [ ] 三精怪：1024×1024 透明 PNG，主体居中、留白足够；墨影只凝实一半，冷白/淡蓝/极淡蓝紫镜光与第一关显形图一致；能清楚辨认守宫、鼠狼、硕鼠。
- [ ] 三精怪：没有墙、壁孔、地面、家具、文字；不是卡通或自然史插图；前景发黑处仍有冷光轮廓，叠在暗色背景上看得清。
- [ ] 所有透明 PNG 边缘干净，没有灰底、白边、棋盘格、文字或水印。
- [ ] 保留原始未压缩图与抠图 PSD/PNG 备份，方便后续统一缩放与微调。

收到素材后，我会完成：统一尺寸与脚底/中心基线；按背景中的窗、墙孔、茶桌、梳妆台与床重新定位调查点；把三女接入普通视角并保留镜中「淡影」；把三只精怪作为镜中专属显形接入东墙；调整「灯灭」状态与冷光强度；跑完线索、推镜定论和卷末流程。

---

## 11. 暂不生成的可选素材（按最小版约定）

- `public/assets/backgrounds/lifu-hall.png`：黄昏李府厅堂 / 庭院，序幕用。
- `public/assets/objects/li-jingshen.png`：李敬慎。
- `public/assets/objects/zhao-dan.png`：赵丹。
- 新的第二关 BGM：先继续使用 `public/assets/audio/bgmusic.mp3`，后续再替换；无需在本轮生成提示词或音频。
- 额外的灯灭、冷月光、墨烟叠层：能由 CSS / SVG 程序绘制，暂不作为必需素材。
