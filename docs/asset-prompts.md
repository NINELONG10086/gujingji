# 第一关后续贴图 · AI 提示词清单

这份清单对应《古镜记：照妖录》第一回「嵩山石堂」的来客与氛围贴图。
**当前状态**：P1 / P2 的四张来客贴图（`visitor-shan.png`、`visitor-mao.png`、`visitor-shan-awake.png`、`visitor-mao-awake.png`）已交付并接入关卡；`spirit-shadow.png` 与 `mirror-mist.png` 仍为可选预留。下面的提示词保留用于后续重绘或第二关素材。

| 优先级 | 文件 | 用途 | 规格 |
| --- | --- | --- | --- |
| P1 | `public/assets/objects/visitor-shan.png` | 山公常态（可点击人物） | 透明 PNG，2:3，建议 1024×1536 |
| P1 | `public/assets/objects/visitor-mao.png` | 毛生常态（可点击人物） | 透明 PNG，2:3，建议 1024×1536 |
| P2 | `public/assets/objects/visitor-shan-awake.png` | 山公镜中显形墨影 | 同画幅，透明 PNG |
| P2 | `public/assets/objects/visitor-mao-awake.png` | 毛生镜中显形墨影 | 同画幅，透明 PNG |
| P3 | `public/assets/objects/spirit-shadow.png` | 通用妖影 / 墨烟叠层 | 透明 PNG，1:1 或 3:4 |
| P3 | `public/assets/effects/mirror-mist.png` | 古镜视角冷雾叠层 | 透明 PNG，16:9，1920×1080 |

## 0. 生成前须知

- **风格基准图**：把现有 `public/assets/backgrounds/songshan-hall.png` 作为风格参考图喂给模型，比单纯堆词更稳定；画面要统一在「墨黑、灰青、旧纸、低饱和、少量暖灯」里。
- **光源方向**：常态人物统一为**右侧暖琥珀色轮廓光 + 左侧冷灰青环境光**；镜中显形统一为**冷蓝白镜光**。
- **画幅与站位**：4 张人物图建议使用同一画幅（2:3）、同一平视机位、同一脚底基线；山公高而瘦，毛生矮而阔；全身从头顶到脚底完整入画，脚底留 5%–8% 空白，便于游戏里对齐与缩放。
- **背景**：优先使用支持透明底的模型/工具直出 RGBA PNG。多数模型并不能真正输出透明底，可以先用**纯色均匀的中性灰背景**生成，再用抠图工具去掉；不要用带场景、地面、石室、文字或棋盘格的图。
- **不要直接写「妖」「白猿」「老龟」等显形词**到常态人物提示词里，否则模型容易提前长出兽耳、尾巴、甲壳。
- **先出山公，再出毛生**：生成毛生时，把山公那张作为风格/人物参考图，能明显提高两张图的统一度；镜中显形同理，以各自常态图做参考。
- 可用的图生图/参考功能：
  - Midjourney：`--ar 2:3 --style raw`，用 `--cref` / `--sref` 做角色和风格参考；Midjourney 不直接出透明底，需灰底抠图。
  - Stable Diffusion / Flux / ComfyUI：固定 seed，加参考图 IP-Adapter / Reference-only；有透明底模型可直接透明输出。
  - 即梦 / 豆包 / 通义万相 / 可灵：用中文提示词，选择「国风 / 水墨 / 志怪 / 半写实」一类风格，画幅设 2:3，避免 3D、卡通、低幼。

---

## 1. 山公 · 常态

**目标文件**：`public/assets/objects/visitor-shan.png`  
**提示**：高、瘦、微微佝偻，须眉皆白；看起来像山中老人，可以有一丝不似凡人的静气，但不要兽化。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身站姿，一位清瘦高挑的老年旅人，身形微微佝偻；白发拢成高髻，插一根旧木簪，白眉长垂至眼角，白须过胸；面容清癯沉静，神情疲惫而温和，隐约有一点不似凡人的幽微静气。身穿墨黑与灰青色的宽袖粗布长袍，衣料陈旧，下摆沾着山路风尘，双手拢在袖中，脚穿旧布鞋。身体正面略向画面右侧转，平视镜头，从头顶到脚底完整入画，人物居中，脚底留少量空白。半写实比例，墨黑、炭灰、灰青与旧纸色，低饱和；枯笔飞白、纸本质感，右侧暖琥珀色灯火轮廓光，左侧冷灰青环境补光，低照度暗调，衣褶细致，安静而略带志怪气质。纯色均匀的中性灰背景，人物孤立，不带场景、地面、家具、投影、道具和文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of a tall, thin elderly male traveler, slightly stooped; white hair tied in a high topknot with an old wooden hairpin, long white eyebrows drooping past the corners of his eyes, a long white beard reaching his chest; a gaunt, calm face, weary but gentle expression with a faint uncanny stillness. He wears a worn ink-black and slate grey-green coarse robe with wide sleeves, the hem dusty from mountain travel, both hands hidden inside the sleeves, old cloth shoes. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera, full figure from head to toe, centered with a small margin beneath the feet. Semi-realistic proportions, muted desaturated palette of ink black, charcoal, slate grey-green and aged paper tones, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber rim light from the right side, cool grey-slate ambient fill from the left, detailed cloth folds, quiet eerie folk-horror mood. Isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no cast shadow, no props, no text.
```

---

## 2. 毛生 · 常态

**目标文件**：`public/assets/objects/visitor-mao.png`  
**提示**：矮、阔、肩背圆厚；长白眉、白须、面阔。下摆可以有一点点潮湿和青苔色，作为古镜显形的伏笔，但不要画甲壳。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身站姿，一位身材矮阔、肩背圆厚的老年旅人；面阔方圆，肤色黝黑，长白眉垂过眼角，白须稀疏，头顶梳一个小发髻；脖子较短，身躯矮壮，穿深褐黑色粗布宽袍，圆肩厚背，双手拢在袖中，姿态安然略显拘谨；衣摆微微潮湿，沾着一点青苔色，脚穿旧布鞋。身体正面略向画面右侧转，平视镜头，从头顶到脚底完整入画，人物居中，脚底留少量空白。半写实比例，墨黑、炭灰、暗褐与灰青，低饱和；枯笔飞白、纸本质感，右侧暖琥珀色灯火轮廓光，左侧冷灰青环境补光，低照度暗调，衣褶细致，安静而略带志怪气质。纯色均匀的中性灰背景，人物孤立，不带场景、地面、家具、投影、道具和文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of a short, stocky, broad-shouldered elderly male traveler; wide square face, dark weathered skin, long drooping white eyebrows past the corners of his eyes, a sparse white beard, small topknot; thick short torso, round heavy shoulders, wearing a dark brown-black coarse robe with wide sleeves, both hands tucked into the sleeves, a composed slightly reserved posture; the hem is faintly damp with a touch of moss green, old cloth shoes. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera, full figure from head to toe, centered with a small margin beneath the feet. Semi-realistic proportions, muted desaturated palette of ink black, charcoal, dark brown and slate grey-green, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber rim light from the right side, cool grey-slate ambient fill from the left, detailed cloth folds, quiet eerie folk-horror mood. Isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no cast shadow, no props, no text.
```

---

## 3. 山公 · 镜中显形

**目标文件**：`public/assets/objects/visitor-shan-awake.png`  
**提示**：与山公常态同画幅、同机位、同脚底基线；以山公常态图做参考。重点是「墨影、半凝实、被镜光照出来」，不要生成完整写实的猿猴或怪物。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，全身墨影，一头被古镜照出的白毛老猿妖影：身形高瘦佝偻，长臂垂至地面，通体披散蓬松白毛，白眉白须，面部藏在墨色与冷光中、不露出清晰五官；形体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，像照在石壁上的影子，而不是完整写实的动物。冷白、淡蓝与极淡的蓝紫色镜光从轮廓和体内透出；整体以墨黑、冷灰和冰蓝为主，低饱和。与常态山公同画幅、同机位、同脚底基线，全身完整、居中，约占画面高度八成，脚底留少量空白；2D手绘游戏特效贴图，纸本质感，安静而略带志怪气息。纯色均匀的中性灰背景，无场景、无地面、无家具、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, full-body spectral silhouette of a white-haired old ape revealed by a magic mirror; tall and hunched, unnaturally long arms hanging to the ground, shaggy white fur covering the body, long white eyebrows and beard, the face hidden in ink wash and cold light with no clear facial features; only half-solid, the edges dissolving into dry-brush strokes, drifting ink smoke and fine cold sparks, like a shadow cast on stone rather than a fully rendered animal. Icy white, pale blue and a faint touch of violet mirror glow bleeding from the rim and within; low-saturation palette of ink black, cold grey and ice blue. Same canvas, camera angle and foot baseline as the human figure, full body centered, about 80% of the canvas height, a small margin beneath the feet; 2D hand-painted game VFX overlay, rough paper texture, quiet eerie folk-horror atmosphere. Isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no props, no text.
```

---

## 4. 毛生 · 镜中显形

**目标文件**：`public/assets/objects/visitor-mao-awake.png`  
**提示**：与毛生常态同画幅、同机位、同脚底基线；以毛生常态图做参考。体量要「矮而阔」，与山公的瘦高白猿形成明显对比；仍是墨影，不画成自然历史插图。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，全身墨影，一只被古镜照出的绿毛老龟妖影：身形宽厚低伏，背甲圆隆，甲缝生着青苔与水藻般的绿毛，头颈半缩，粗壮四肢伏在地面；形体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，像照在石壁上的影子，而不是完整写实的动物。冷白、淡蓝与极淡的蓝紫色镜光从甲缝和轮廓透出；整体以墨黑、冷灰、青灰和苔绿为主，低饱和。与常态毛生同画幅、同机位、同脚底基线，全身完整、居中，高度约占画面三分之二、横向更宽，脚底留少量空白；2D手绘游戏特效贴图，纸本质感，安静而略带志怪气息。纯色均匀的中性灰背景，无场景、无地面、无家具、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, full-body spectral silhouette of an ancient green-haired turtle revealed by a magic mirror; broad and low, a heavy domed shell covered with moss-green, algae-like hair, its long neck half withdrawn, thick limbs crouched close to the ground; only half-solid, the edges dissolving into dry-brush strokes, drifting ink smoke and fine cold sparks, like a shadow cast on stone rather than a fully rendered animal. Icy white, pale blue and a faint touch of violet mirror glow bleeding through the shell and along the rim; low-saturation palette of ink black, cold grey, slate and moss green. Same canvas, camera angle and foot baseline as the human figure, full body centered, about 65% of the canvas height with a wider footprint, a small margin beneath the feet; 2D hand-painted game VFX overlay, rough paper texture, quiet eerie folk-horror atmosphere. Isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no props, no text.
```

---

## 5. 通用负面提示词

### 常态人物（山公 / 毛生）

```text
text, watermark, signature, logo, UI, border, frame, complex background, scenery, room, temple, floor, furniture, ground shadow, multiple people, two characters, animal ears, tail, fur, turtle shell, scales, monster, demon, ghost, weapon, blood, gore, modern clothing, glasses, hat, bright saturated colors, neon, glossy, 3D render, CGI, plastic texture, anime, cartoon, chibi, simple flat vector, cropped head, cropped feet, extra limbs, deformed hands, overexposed, harsh flash, HDR, photo
```

### 镜中显形（两张显形墨影）

```text
gore, corpse, blood, photorealistic animal, natural history illustration, fully rendered monster, roaring, sharp fangs, violent expression, cute, cartoon, anime, chibi, 3D render, plastic texture, bright saturated colors, neon, complex background, room, floor, wall, props, text, watermark, logo, UI, border, extra limbs, duplicate body, cropped head, cropped feet, human face, modern clothes
```

---

## 6. 可选：氛围叠层

### 6.1 通用妖影 / 墨烟：`public/assets/objects/spirit-shadow.png`

**用途**：古镜视角里叠在调查点背后的墨影，或留给后续关卡复用；不是具体某一只精怪。

#### 中文提示词

```text
中国古代志怪水墨风游戏特效叠层，透明底墨影：一道高瘦、摇晃的人形暗影，边缘化作浓墨、枯笔飞白与飘散墨烟，形体不完整，没有清晰五官和具体物种特征，像被古镜照到墙上的妖影；冷蓝白微光从边缘渗出，整体半透明，中心较实、边缘完全渐隐；2D手绘，墨黑、青灰、冷蓝，低饱和；无场景、无地面、无文字，适合直接叠加。
```

#### English Prompt

```text
Chinese dark fantasy ink-wash VFX overlay, transparent-background shadow sprite: a tall, wavering humanoid shadow dissolving into dense black ink, dry-brush strokes and drifting smoke, an incomplete silhouette with no clear face or species-specific features, like a demon shadow cast on a wall by a magic mirror, faint icy blue-white rim light bleeding along the edges, semi-transparent with a denser core and fully fading edges, 2D hand-painted, ink black, slate grey and cold blue, low saturation, no scenery, no floor, no text, ready to overlay.
```

**负面提示词**

```text
solid background, scene, room, wall, floor, single-color background, opaque, hard edges, rectangular border, text, watermark, frame, cartoon, anime, 3D render, bright saturated colors, gore, blood
```

### 6.2 古镜冷雾：`public/assets/effects/mirror-mist.png`

**用途**：16:9 全屏叠加层，`mix-blend-mode: screen` 使用；中心保持干净，避免压住 UI 与热点提示。

#### 中文提示词

```text
16:9横版古镜视角冷雾叠层，透明背景：淡蓝、靛青与银白微光，墨烟与薄雾从画面四周和下方漫起，中心区域保持干净通透，四周边缘完全渐隐为透明；没有具体物体，没有硬边，没有文字，低饱和，手绘水墨质感，适合屏幕混合叠加。
```

#### English Prompt

```text
16:9 widescreen magic-mirror vision overlay, transparent background: cold pale-blue, indigo and silver mist with drifts of ink smoke and fine luminous particles, fog gathering around the edges and lower third while the center stays clear and open, all edges softly feathered to full transparency; no recognizable objects, no hard edges, no text, low saturation, hand-painted ink-wash texture, designed for screen-blend compositing.
```

**负面提示词**

```text
scene, room, architecture, person, animal, face, solid black background, opaque, hard borders, sharp rectangle, text, watermark, UI, frame, bright saturated colors, neon, 3D render, photo
```

---

## 7. 交付与验收

- [ ] 人物为透明底 PNG，边缘干净，没有灰底残边、棋盘格、文字或边框。
- [ ] 同一组常态 / 显形使用同一画幅、同一相机高度、同一脚底基线；山公高瘦，毛生矮阔，两人放在一起比例合理。
- [ ] 常态人物没有兽耳、尾巴、甲壳、獠牙等提前精怪化的特征。
- [ ] 常态光照为右侧暖、左侧冷；显形为冷蓝白镜光。
- [ ] 脚部完整，头顶与脚底都留有少量空白；人物没有被裁切。
- [ ] 同时保留一份未压缩原图与抠好的透明底 PNG，方便后续微调。

收到素材后，我会进行二次处理：统一尺寸与脚底基线、压暗高光、补程序投影，调整 `songshan.js` 中的人物热点区域，并把镜中显形贴图接到古镜视角里。
