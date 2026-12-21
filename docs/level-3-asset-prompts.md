# 旧终章「庐山别镜」素材 · AI 提示词清单（历史归档）

对应旧概念设计：[level-3-concept.md](level-3-concept.md)。  
编号说明：这是三回时期的终章素材清单；现行终章为第五回，设计见 [level-5-lushan-concept.md](level-5-lushan-concept.md)，新增旧梦素材见 [five-chapter-asset-prompts.md](five-chapter-asset-prompts.md)。  
**状态**：以下 4 张素材均已交付并接入终章；原图、完整抠图与裁切记录保存在 `art-source/level-3/`。  
本清单包含终章所需的 3 张 P0 素材与 1 张 P1 可选素材（空镜已实际采用）；背景音乐继续复用 `public/assets/audio/bgmusic.mp3`，本轮不生成音频。  
实际交付规格：`lushan-cottage.png` 1344×756 RGB；`su-bin.png` 原 832×1248 灰底 → 裁切 394×1110 RGBA；`spirit-zizhen.png` 原 832×1248 → 裁切 672×1089 RGBA；`ancient-mirror-empty.png` 原 1024×1024 → 裁切 764×808 RGBA。

| 优先级 | 目标文件 | 用途 | 设计规格 |
| --- | --- | --- | --- |
| P0 | `public/assets/backgrounds/lushan-cottage.png` | 庐山草堂主场景 | 16:9，1672×941，不透明 PNG |
| P0 | `public/assets/objects/su-bin.png` | 苏宾，全身立姿 | 2:3，832×1248，透明 PNG |
| P0 | `public/assets/objects/spirit-zizhen.png` | 镜中灵紫珍 | 1:1，1024×1024，透明 PNG |
| P1 | `public/assets/objects/ancient-mirror-empty.png` | 卷末「镜去匣空」空镜 | 3:4，864×1152，透明 PNG |

## 0. 先读：终章仍然要和前两关「像一套画」

### 0.1 背景

- **同时导入前两关的背景作风格参考**：
  - `public/assets/backgrounds/songshan-hall.png`（石堂）
  - `public/assets/backgrounds/lifu-attic.png`（李府阁子）
- 两者只用于继承**笔触、纸本颗粒、低饱和色阶、木石/墙面磨损、冷暖光关系、暗角与细节密度**；不要复制它们的场景布局、佛像浮雕、供桌、石灯笼、梳妆台、床或窗棂。
- 终章是收尾，可以在光线上比前两关**稍暖、稍开阔**（茶炉炭火、黄昏山光、云海），但不能突然变成明亮日景、鲜艳国潮或 3D 游戏场景。仍要保持墨黑、炭灰、灰青、旧纸和少量暖光的总体色感。
- 构图上要留出两个人物位置：
  - 苏宾可以站在/坐在茶案右侧或后方；
  - 镜中紫珍出现时可以叠在茶案后方或画面中央偏左；
  - 茶案、茶炉、竹简、窗景等关键物件都不要被人物位置完全挡住。
- 必须为**空场景**：不要画人、动物、龙、神怪、倒影或文字。

### 0.2 苏宾

- 画风参考 `public/assets/objects/visitor-shan.png` 和 `visitor-mao.png`，只继承水墨笔触、纸本质感、半写实比例、暖右冷左的光向与透明抠图方式。
- 不要参考他们的年龄、长胡须、体态或衣服。
- 苏宾是凡人，不是神仙、不是妖，不要给他加发光眼睛、法光、悬浮、符咒、道冠等特效。

### 0.3 紫珍

- 显形风格参考 `public/assets/objects/visitor-shan-awake.png` 与 `visitor-mao-awake.png`；仅参考墨影边缘、半凝实、冷色镜光、纸本质感，不要参考白猿或绿毛龟的形体。
- 紫珍不是被降伏的妖，是镜中灵；要有**温和、疲倦、将行**的眼神与气质。可以庄严，但不要狰狞、恐怖、凶戾。
- 不要画成西方龙、四足飞龙、狐妖、蛇妖或性感人形女子；本体保持「龙头蛇身，朱冠紫服，面目不可辨，只露温和疲惫的眼睛」。

### 0.4 画幅与交付

- 背景 16:9、1672×941；人物 2:3、832×1248；紫珍 1:1、1024×1024；空镜 3:4、864×1152。
- 人物与紫珍若先出中性灰底，需抠成干净透明 PNG；不要白底、黑底、棋盘格、场景底或明显灰边。
- 空镜可做透明底，也可做深色底；若用作卷末主视觉，后续会统一调色。
- 所有图都不要文字、题跋、印章、水印、logo、UI、边框、拼图格。

---

## 1. 庐山草堂（主背景）

**目标文件**：`public/assets/backgrounds/lushan-cottage.png`  
**风格参考**：`songshan-hall.png` + `lifu-attic.png`（必须导入）  
**画面功能**：苏宾与王勣对坐烹茶；茶炉、卦简、山景、茶案为可调查处。

### 中文提示词

```text
请同时以随附的两张背景（嵩山石堂 songshan-hall.png、李府夜阁 lifu-attic.png）作为唯一画风参考：严格沿用它们的2D手绘水墨志怪质感、干湿笔触、旧纸与木板竹帘颗粒、低饱和墨黑/炭灰/灰青/旧纸色调、冷暖光关系、暗角与细节密度。不要沿用石堂的佛像、供桌、石灯笼，也不要沿用李府阁子的架子床、梳妆台和窗棂布局。

16:9横版中国古代志怪水墨风2D游戏场景底图，黄昏将入夜，庐山山间的一间临云草堂，平视机位。室内无人、无动物、无龙、无神怪、无文字。草堂是半开放的茅亭式小屋：深色旧木柱、竹梁与半卷草帘，地面是旧木板与竹席；朝向山谷的一侧敞开，外面是黄昏的青灰云海、层叠远山和少量暮色余金，山雾从外缓缓漫进来。

室内陈设：
- 画面右侧或中右是一只小茶炉，炭火正红，炉上小陶釜冒着白汽；旁边一盏小油灯，火苗低而稳，是室内的主要暖光；
- 画面中间偏下是一张低矮竹木茶案，案上两只素色茶盏、一只小陶壶，茶盏摆在相对的两个位置；
- 茶案旁放着一卷摊开的竹简和几枚卦签，竹简旁是一只旧布茶巾；
- 画面左侧或后方是一张旧矮榻/蒲团与一只旧琴囊，旁边可有一轴无题字的旧山水挂画；
- 地面与榻前留出可站人/落座的位置，茶案周围不要堆满高大物件。

光线：整体是黄昏山间的低照度，但要给终章一点开阔与呼吸感。冷灰青山雾从敞开的山谷侧漫入，与室内茶炉、油灯的暖琥珀光形成柔和对比；远处山影与云海层次清楚，室内暗部有细节。墨黑、炭灰、灰青、暗木色与旧纸色为主，低饱和；2D手绘厚涂水墨结合细线，宣纸颗粒和笔触与参考图一致；四角轻暗角。不要白昼强光，不要高饱和晚霞，不要霓虹，不要现代物品，不要西方家具，不要神像佛像，不要文字。
```

### English Prompt

```text
Strictly use BOTH attached backgrounds (songshan-hall.png and lifu-attic.png) as the only style references: match their 2D hand-painted ink-wash Chinese folk-horror rendering, dry and wet brushwork, aged paper, wood and bamboo grain, low-saturation palette of ink black, charcoal, slate grey and aged paper tones, warm/cold light relationship, vignette and detail density. Do NOT copy their layouts, Buddha relief, offering table, stone lantern, canopy bed, dressing table or window lattice arrangement.

16:9 widescreen Chinese dark-fantasy ink-wash 2D game background, dusk turning to evening, a thatched mountain cottage in Lushan open to a sea of clouds, eye-level camera. Empty interior, no people, no animals, no dragon, no spirits, no text. A semi-open thatched pavilion: dark old timber posts, bamboo beams, half-rolled reed blinds, old wooden floorboards and a bamboo mat; the valley side is open, revealing blue-grey dusk clouds, layered distant mountain ridges and a little muted golden horizon light, with mist drifting in.

Interior:
- on the right or center-right, a small tea stove with glowing red charcoal and a clay kettle steaming; a small oil lamp with a low steady flame as the main warm light;
- in the center foreground, a low bamboo-and-wood tea table with two plain tea bowls and a small clay teapot, set for two;
- beside the table, an opened bundle of bamboo slips and a few divination stalks, with an old cloth tea towel;
- on the left or back, a low couch/cushion, an old wrapped qin, and optionally a faded ink landscape scroll with no writing;
- leave clear areas for one person to stand or sit near the table; do not block the table with tall furniture.

Lighting: low-key mountain dusk overall, but slightly more open and breathing than the earlier chapters. Cool grey-green mountain mist enters from the open valley side and contrasts gently with warm amber light from the charcoal tea stove and oil lamp; distant mountain silhouettes and clouds keep clear layering, interior shadows retain detail. Dominant palette of ink black, charcoal, slate grey, dark wood brown and aged paper, low saturation; 2D hand-painted painterly ink-wash with fine linework, paper grain and brush texture matching the references; gentle dark vignette. No harsh daylight, no oversaturated sunset, no neon, no modern objects, no Western furniture, no Buddha statue, no text, no watermarks.
```

### 负面提示词（背景）

```text
people, person, man, woman, face, hands, figures, animals, dragon, serpent, ghost, spirit, monster, statue, Buddha, shrine, altar, offering table, incense burner, stone lantern, modern furniture, electric light, electric lamp, neon, bright daylight, harsh sunlight, overexposed, blown highlights, HDR, high saturation, vivid orange sunset, glossy, plastic, 3D render, CGI, photograph, realistic photo, cartoon, anime, chibi, flat vector, cluttered interior, copied songshan-hall layout, copied lifu-attic layout, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, HUD, border, frame, puzzle grid
```

---

## 2. 苏宾

**目标文件**：`public/assets/objects/su-bin.png`  
**参考图**：`visitor-shan.png` / `visitor-mao.png`（只取画风与光向）  
**提示**：庐山处士，略通易道；清瘦、沉静、温和；不要神仙化，不要和山公、毛生撞脸。

### 中文提示词

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位四十余岁至五十岁的中国古代隐士苏宾：清瘦修长，面庞清癯，短须或浅须，眉目温润沉静，眼中带一点看透世事的了然，嘴角有极淡的笑意；乌发束成简单高髻，插一根旧竹簪；穿墨青与灰绿色交领宽袖旧长衫，外罩一件褪色灰褐布氅，衣料素净低饱和；双手拢在袖中，姿态从容安静。身体略向画面右侧转，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青与旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖琥珀色炉火轮廓光，左侧冷灰青山雾补光，低照度暗调，衣褶细致，安静通透，带一点隐士气质，不是神仙，不是妖怪。从头顶到脚底完整入画，人物居中，脚底留约6%空白；纯色均匀的中性灰背景，人物孤立，无场景、无地面、无家具、无投影、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Su Bin, a Chinese mountain hermit scholar in his forties to fifties: tall and lean, gaunt scholarly face, a short or light beard, gentle calm brows and eyes that look as though he has seen through worldly affairs, the faintest smile at the corners of his mouth; dark hair tied in a simple high topknot with an old bamboo hairpin; he wears a faded ink-teal and slate grey-green crossed-collar robe with wide sleeves and a worn grey-brown outer cloak, modest low-saturation fabric; both hands tucked into his sleeves, composed and quiet. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey-green and aged paper tones, rough dry-brush edges, subtle paper grain, cinematic low-key lighting, warm amber stove-light rim from the right, cool grey-green mountain mist fill from the left, detailed cloth folds, quiet, clear and slightly hermit-like, not a deity and not a monster. Full figure from head to toe, centered, about 6% empty space beneath the feet; isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no cast shadow, no props, no text, no watermark.
```

---

## 3. 紫珍（镜中灵）

**目标文件**：`public/assets/objects/spirit-zizhen.png`  
**参考图**：`visitor-shan-awake.png` / `visitor-mao-awake.png`（只取墨影、冷色镜光与纸本特效）  
**提示**：龙头蛇身、朱冠紫服、面目不可辨，只露出温和而疲惫的眼睛。是告别的镜灵，不是恐怖怪物。

### 中文提示词

```text
中国古代志怪水墨风2D古镜显形贴图，一位被古镜照出的镜中灵「紫珍」：龙头蛇身，头部是威严而不狰狞的中国龙首，长须柔和，眼睛温和而疲惫；头戴暗朱红色小冠，身穿宽袖紫色旧袍，蛇身盘绕，部分身体隐在袍服与墨烟之中；面目隐在墨色和冷光里，看不真切，只露出那双温和、疲倦、仿佛将行的眼睛。形体只凝实一半，边缘化作枯笔飞白、飘散墨烟与细碎冷光，不是完整写实的怪物；她不是令人畏惧的妖，而是温和而疲倦的灵。冷白、淡蓝与极淡的紫色镜光从轮廓和衣袍中透出，可以有一点极暗的朱红或旧金，但整体仍是墨黑、冷灰、暗紫与冰蓝的低饱和配色。主体居中，约占画面高度八成，四周留空；2D手绘游戏特效贴图，纸本质感，安静、悲悯而略带志怪气息；不要獠牙、血迹、狰狞面孔或恐怖表情。纯色均匀的中性灰背景，无场景、无地面、无家具、无道具、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash illustration, hand-painted 2D game VFX sprite, Zizhen, the spirit of a magic mirror, revealed by the mirror: a dragon's head on a serpentine body, the head a dignified Chinese dragon head rather than a frightening one, long soft whiskers, gentle and tired eyes; she wears a small dark crimson crown and a wide-sleeved purple robe; the serpent body coils around and is partly hidden in the robe and ink smoke; her face is obscured by ink and cold light, never fully visible, except for those gentle, weary, departing eyes. Only half-solid, her edges dissolve into dry-brush strokes, drifting ink smoke and fine cold sparks, like a spirit reflected in a mirror rather than a fully rendered monster; not a frightening demon, but a gentle, tired spirit. Cold white, pale blue and very faint violet mirror light glows from the rim and through the robe, with hints of very dark crimson or old gold, but the overall palette remains low-saturation ink black, cold grey, dark violet and ice blue. Centered subject, about 80% of the canvas height, clear margin on all sides; 2D hand-painted game VFX overlay, rough paper texture, quiet, sorrowful and slightly uncanny; no fangs, no blood, no snarling face, no horror expression. Isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no props, no text.
```

---

## 4. 可选：空镜（镜去匣空）

**目标文件**：`public/assets/objects/ancient-mirror-empty.png`  
**参考图**：`ancient-mirror-awake.png` 与 `ancient-mirror.png`（只取铜镜形制与画风）  
**用途**：终章卷末替代 `ancient-mirror-awake.png`，显示「镜去匣空」。

### 中文提示词

```text
中国古代志怪水墨风2D道具贴图，一只打开的旧铜镜匣与古铜镜：镜面已彻底暗下去，只剩最后一缕极淡的冷光将散未散，匣内空空，衬着褪色旧布；镜缘有古旧云纹与铜绿，铜镜与木匣带着岁月磨损；没有人物、没有倒影、没有龙、没有灵体，没有蓝紫色镜光，也没有任何文字。整体以墨黑、铜绿、暗褐、旧纸色为主，低饱和；2D手绘，纸本质感，安静、空寂，像一场漫长的照见之后终于安静下来。主体居中，约占画面高度八成，四周留空；纯色均匀的中性灰背景，无场景、无地面、无家具、无投影、无文字。
```

### English Prompt

```text
Chinese dark fantasy ink-wash 2D game prop illustration: an opened old bronze mirror case and ancient bronze mirror, its surface completely dark, only the last faint trace of cold light about to fade; the open case is empty, lined with faded old cloth; the mirror rim has old cloud patterns and verdigris, the mirror and wooden case showing years of wear; no people, no reflections, no dragon, no spirit, no blue-violet mirror glow, no text. Dominant palette of ink black, verdigris, dark brown and aged paper, low saturation; 2D hand-painted, rough paper texture, quiet, empty, as if, after a long vigil of reflections, everything has finally fallen still. Centered subject, about 80% of the canvas height, clear margin on all sides; isolated on a flat uniform neutral medium-gray background, no scenery, no floor, no furniture, no cast shadow, no text.
```

---

## 5. 通用负面提示词

### 背景

```text
people, person, man, woman, face, hands, figures, animals, dragon, serpent, ghost, spirit, monster, statue, Buddha, shrine, altar, offering table, incense burner, stone lantern, modern furniture, electric light, neon, bright daylight, harsh sunlight, overexposed, blown highlights, HDR, high saturation, vivid orange sunset, glossy, plastic, 3D render, CGI, photograph, realistic photo, cartoon, anime, chibi, flat vector, cluttered interior, copied songshan-hall layout, copied lifu-attic layout, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, HUD, border, frame, puzzle grid
```

### 苏宾

```text
text, watermark, signature, logo, UI, border, frame, complex background, scenery, room, temple, floor, furniture, table, chair, tea table, props, ground shadow, multiple people, two characters, animal ears, tail, scales, fur, monster, demon, ghost, corpse, blood, gore, zombie, glowing eyes, magic aura, immortal halo, modern clothing, glasses, hat, bright saturated colors, neon, glossy, 3D render, CGI, plastic texture, anime, cartoon, chibi, simple flat vector, cropped head, cropped feet, extra limbs, deformed hands, extra fingers, overexposed, harsh flash, HDR, photo
```

### 紫珍

```text
gore, corpse, blood, photorealistic animal, natural history illustration, violent expression, sharp fangs, roaring, frightening demon, horror, western dragon, four legs, wings, full dragon body with legs, cute, cartoon, anime, chibi, human face, fully visible face, modern clothes, bright saturated colors, neon, complex background, room, wall, floor, props, text, watermark, logo, UI, border, extra limbs, duplicate body, cropped head, cropped tail, 3D render, plastic texture, overexposed, white background, black background, checkerboard
```

### 空镜

```text
people, person, face, hands, dragon, spirit, ghost, glowing eyes, blue-violet glow, magic aura, bright reflections, text, watermark, logo, UI, frame, modern mirror, electric light, high saturation, neon, 3D render, photo, anime, cartoon, cluttered background, scenery, floor, furniture
```

---

## 6. 出图顺序与验收

### 出图顺序

1. **先出庐山草堂背景**，并检查它与前两张背景放在一起是否像同一套美术；
2. 用新背景 + 前两关人物贴图作参考，出 **苏宾**；
3. 用第一关显形图作参考，出 **紫珍**；
4. 如果要做更完整的终章卷末，再出可选的 **空镜**。

### 交付验收清单

- [ ] 背景与 `songshan-hall.png`、`lifu-attic.png` 并排对比：笔触、纸本颗粒、低饱和墨色、冷暖光、暗角与细节密度来自同一套美术，不是 3D、照片、动漫或高饱和插画。
- [ ] 背景为全新庐山草堂构图，没有复制石堂的佛像/供桌/石灯笼，也没有复制李府阁子的床/梳妆台/窗棂；16:9、1672×941 或同比例可无损缩放。
- [ ] 背景无人、无龙、无动物、无神怪、无倒影、无文字、无 UI；能辨认茶炉、两只茶盏、茶案、竹简/卦签、草帘/竹帘与远山云海；有足够空位叠加苏宾与紫珍。
- [ ] 苏宾：832×1248 透明 PNG，全身完整，脚底留约 6% 空白；水墨人物风格与第一关来客一致，暖右冷左光向；不是神仙、不是妖怪、不撞脸山公毛生。
- [ ] 紫珍：1024×1024 透明 PNG，能辨认为中国龙首、蛇身、紫袍、朱冠；面目隐在墨与冷光里，只露温和疲惫的眼睛；整体半凝实，冷白/淡蓝/淡紫，不是恐怖怪物，不是西方龙。
- [ ] 紫珍没有血、獠牙、夸张凶相、现代衣物，也没有连同山水、房间、地面一起画入；放在深色镜中背景上时轮廓和眼睛仍清晰。
- [ ] 空镜（若制作）：864×1152 透明 PNG（或透明底），铜镜/镜匣风格与现有 mirror 图一致，镜光已收，无人物、无反射、无灵体。
- [ ] 所有透明 PNG 边缘干净，无灰底白边、棋盘格、文字或水印；保留未压缩原图与抠图备份。

以上素材已接入：终章使用单目标推理布局；苏宾接入普通视角，紫珍接入镜中视角；卷末按 `ending.mirror` 使用空镜，完成全剧收束。
