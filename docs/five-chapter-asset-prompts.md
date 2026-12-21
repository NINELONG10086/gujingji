# 五回扩展 · 新增素材 AI 提示词

对应设计：

- 五回总览：[five-chapter-plan.md](five-chapter-plan.md)
- 第二回：[level-2-zhangqi-concept.md](level-2-zhangqi-concept.md)
- 第四回：[level-4-yingwu-concept.md](level-4-yingwu-concept.md)
- 第五回：[level-5-lushan-concept.md](level-5-lushan-concept.md)

> 状态：本清单中的 3 张背景与 7 张人物 / 精怪素材均已交付、去灰底裁切并接入游戏；下文保留为规格与重绘提示词。  
> 本清单只列**新增图像素材**。现有古镜、庐山草堂、苏宾、紫珍、空镜等继续复用，不需要重做；五回 BGM 为随后另行提供的五首音频（见 `public/assets/README.md`）。

## 0. 交付总则

### 画风参考

**所有新背景必须同时导入以下三张已有背景作为画风参考**：

- `public/assets/backgrounds/songshan-hall.png`
- `public/assets/backgrounds/lifu-attic.png`
- `public/assets/backgrounds/lushan-cottage.png`

只继承笔触、纸本颗粒、低饱和色阶、木石/旧纸磨损、冷暖光关系和细节密度；不要复制三关的构图、佛像浮雕、供桌、床榻、梳妆台或茶炉山景布局。

**人物与精怪**参考现有同类素材的画风：

- 人物：`su-bin.png`、`visitor-shan.png`、`visitor-mao.png`、`li-daughter-1/2/3.png`
- 镜中精怪：`spirit-zizhen.png`、`spirit-gecko.png`、`spirit-weasel.png`、`spirit-rat.png`

只继承墨线、纸本质感、半写实比例、暖右冷左的光向与边缘处理，不复制具体脸、体态、服装和精怪种类。

### 规格

| 类型 | 规格 |
| --- | --- |
| 背景 | 16:9 横构图，优先 1672×941；至少 1344×756；不透明 PNG |
| 人物立绘 | 2:3，832×1248；透明 PNG（也可先生成中性灰底原图，由我抠图） |
| 镜中精怪 | 1:1，1024×1024；透明 PNG（也可先生成中性灰底原图） |
| 画面内容 | 背景无人、无动物、无神怪、无文字、无 UI、无水印；人物完整入画，居中，不裁头脚 |

**建议先生成中性灰底 PNG**（`#808080` 附近均匀纯色），我会统一去灰底、裁切和接入；灰底原图会备份到 `art-source/`。  
所有图都要保留文件原名；最终项目路径见每节标题。

### 优先级

- **P0 必需**：`zhangqi-house`、`yingwu-house`、`zizhen-dream`、`zhang-daughter`、`spirit-rooster`、`yingwu`、`spirit-fox`、`zhang-longju`
- **P1 建议**：`zhang-qi`、`cheng-xiong`（不做立绘也能用文字调查，但做了会更完整）

---

## 1. 背景一：张琦宅（第二回）

**目标文件**：`public/assets/backgrounds/zhangqi-house.png`  
**用途**：宋汴张琦家，夜哭怪病与老雄鸡藏身之地。  
**风格参考**：三张现有背景（必须同时导入）。

### 中文提示词

```text
请同时以三张随附背景（songshan-hall.png、lifu-attic.png、lushan-cottage.png）作为唯一画风参考：严格沿用2D手绘水墨志怪质感、干湿笔触、旧纸与木板竹席颗粒、低饱和墨黑/炭灰/灰青/旧纸色、冷暖光关系、暗角和细节密度。不要复制石堂的佛像供桌、李府阁子的架子床与梳妆台，也不要复制庐山草堂的茶炉和山景布局。

16:9横版，黄昏将入夜的宋汴普通人家（张琦宅）室内与一角院落，平视机位，无人、无动物、无鸡、无神怪、无文字。清贫但收拾得整洁的木构民居：画面中左部是一张旧木榻/病榻，帐幔半垂，床边有矮几、药碗、旧布巾和一盏将燃的油灯；画面右侧半开的木门外能看到院角一座空鸡舍，鸡舍口散着几根灰褐色旧羽，食槽空着，暗示家里养了多年的鸡已不见；梁柱、纸窗、竹席、旧陶罐、破旧桌案等细节丰富；地面留有空位，方便叠加人物和调查点，画面中央不要堆满高大物件。

光线：夜色渐起，室内以低而稳定的暖黄油灯为主，院外冷蓝月光和暮色从门窗渗入；整体低照度，暗部保留木纹、纸纹和旧漆细节。氛围清寒、安静、藏着一声夜哭的普通人家；不要鬼屋、不要血腥、不要现代物品。
```

### English Prompt

```text
Strictly use ALL THREE attached backgrounds (songshan-hall.png, lifu-attic.png, lushan-cottage.png) as the ONLY style references: match their 2D hand-painted ink-wash Chinese folk-horror rendering, dry and wet brushwork, aged paper, wood and bamboo grain, low-saturation palette of ink black, charcoal, slate grey and aged paper, warm/cold light relationship, vignette and fine detail density. Do NOT copy the Buddha relief or offering table of the stone hall, the canopy bed and dressing table of Li Mansion, or the tea stove and mountain view of the Lushan cottage.

16:9 widescreen, a modest Song/Bian commoner's house at dusk turning to night: Zhang Qi's home, eye-level camera. Empty of people, animals, chickens, spirits and text. A simple, tidy timber house: on the left-center, an old wooden sickbed with a half-drawn curtain, a low stool, a medicine bowl, an old cloth and a small oil lamp about to burn; through the half-open wooden door on the right, a small empty chicken coop is visible in the corner of the yard, a few grey-brown old feathers scattered at its entrance and an empty feed trough, hinting that the family's long-kept chicken has vanished. Detailed wooden beams, paper windows, bamboo mats, old clay jars and worn furniture; leave floor space for overlaid characters and investigation points, do not clutter the center with tall objects.

Lighting: night is falling; low warm oil-lamp light inside, cold blue moonlight and dusk coming through door and windows. Low-key exposure, wood grain and paper texture retained in the shadows. Quiet, cold, modest domestic atmosphere with a hidden night cry; no haunted-house clichés, no gore, no modern objects.
```

### 负面提示词

```text
people, person, figures, child, girl, old man, hands, face, animal, chicken, rooster, hen, bird, fox, ghost, spirit, monster, blood, gore, exaggerated horror, bright daylight, harsh sunlight, overexposed, HDR, high saturation, neon, modern furniture, electric light, copied songshan-hall layout, copied lifu-attic layout, copied lushan-cottage layout, ornate wealthy mansion, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, frame, border, puzzle grid
```

---

## 2. 背景二：程雄宅（第四回）

**目标文件**：`public/assets/backgrounds/yingwu-house.png`  
**用途**：长乐坡程雄宅，大业七年旧忆，鹦鹉与王度旧事。  
**风格参考**：三张现有背景（必须同时导入）。

### 中文提示词

```text
请同时以三张随附背景（songshan-hall.png、lifu-attic.png、lushan-cottage.png）作为唯一画风参考：严格沿用2D手绘水墨志怪质感、干湿笔触、旧纸和旧木颗粒、低饱和墨黑/炭灰/灰青/旧纸色、冷暖光关系、暗角与细节密度。不要复制石堂、李府、庐山草堂的具体布局。

16:9横版，黄昏时分的长乐坡程雄宅：一间简朴的旧木厅堂，半开着院门。平视机位，无人、无动物、无狐狸、无神怪、无文字。室内陈设简单而有人住过的痕迹：一张旧木桌摆着一只陶酒壶和两只酒盏，桌边有旧布巾；门边放着一只旧客留下、没有取走的行囊与卷起的铺盖；纸窗半旧，墙上挂一轴无题字的淡墨山水；屋角有竹架、陶罐、草席等。地面留空，便于叠加人物与调查点，中央不要摆高大物件。

光线：落日从院门斜照进来，室内有一盏小火灯；暖琥珀光在右，门外与屋角是冷灰青暮色；整体低照度、安静、带一点等待太久的空寂感。不要豪华宅院，不要夜景中的鬼屋感，不要现代物品。
```

### English Prompt

```text
Strictly use ALL THREE attached backgrounds (songshan-hall.png, lifu-attic.png, lushan-cottage.png) as the ONLY style references: match their 2D hand-painted ink-wash Chinese folk-horror rendering, dry and wet brushwork, aged paper and old timber grain, low-saturation palette of ink black, charcoal, slate grey and aged paper, warm/cold light relationship, vignette and detailed density. Do NOT copy the specific layouts of the stone hall, Li Mansion or Lushan cottage.

16:9 widescreen, Cheng Xiong's house at Chang'an Slope at dusk: a plain old timber hall with a half-open courtyard gate, eye-level camera. Empty of people, animals, foxes, spirits and text. Simple, lived-in furnishings: a worn wooden table with a clay wine jug and two small wine cups, an old cloth nearby; by the door, a traveler's bundle and rolled bedding left behind and never retrieved; aged paper windows, a faded ink landscape scroll with no writing on the wall; bamboo racks, clay jars and straw mats in the corners. Leave clear floor space for overlaid characters and investigation points; do not put tall objects in the center.

Lighting: warm amber sunset enters through the gate, a small lamp inside; warm lamp light on the right, cold grey-green dusk outside and in the shadows. Low-key, quiet, with the empty feeling of someone who has waited too long. Not a wealthy mansion, not a haunted house at midnight, no modern objects.
```

### 负面提示词

```text
people, person, figures, woman, man, maid, face, hands, fox, animal, bird, ghost, spirit, monster, bright daylight, harsh sunlight, overexposed, HDR, high saturation, neon, palace, wealthy mansion, modern furniture, electric light, copied songshan-hall layout, copied lifu-attic layout, copied lushan-cottage layout, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, frame, border, puzzle grid
```

---

## 3. 背景三：紫珍旧梦（第五回）

**目标文件**：`public/assets/backgrounds/zizhen-dream.png`  
**用途**：大业九年蒲陕张龙驹家的夜疫旧梦；终章可玩独立场景。  
**风格参考**：三张现有背景（必须同时导入）；气质可参考 `lifu-attic.png` 的夜色，但不要复制其房间。

### 中文提示词

```text
请同时以三张随附背景（songshan-hall.png、lifu-attic.png、lushan-cottage.png）作为唯一画风参考：严格沿用2D手绘水墨志怪质感、干湿笔触、旧纸和旧木颗粒、低饱和墨黑/炭灰/灰青/旧纸色、冷暖光关系、暗角和细节密度。不要复制三关的任何具体布局。

16:9横版，大业九年蒲陕张龙驹家的内室，夜间，时疫蔓延。平视机位，无人、无动物、无龙、无神怪、无文字。这是一间清寒小吏家的病房：几张草席/木榻并排，铺着旧被，床边有药碗、药炉、旧布巾、陶罐；纸窗半掩，冷月从窗纸漏进来，屋角有低矮的炭盆/火盆；木桌上有打开的旧镜匣空位、旧书卷或札记；梁柱、纸窗、木地板和旧漆细纹清楚。画面要留出两个可叠加人物与调查点的空位，中央和前景不要堆满高大物件。

光线：冷蓝月色与淡紫灰雾从窗边漫入，炭盆有微弱暖红；整体低照度、清冷、带病气和一点梦境的悬浮感，但仍然是可信的古代室内，不要天堂、不要宫殿、不要现代医院；暗部保留木纹、纸纹和药气般的水墨层次。不要人、不要龙、不要灵体出现在背景图里。
```

### English Prompt

```text
Strictly use ALL THREE attached backgrounds (songshan-hall.png, lifu-attic.png, lushan-cottage.png) as the ONLY style references: match their 2D hand-painted ink-wash Chinese folk-horror rendering, dry and wet brushwork, aged paper and old timber grain, low-saturation palette of ink black, charcoal, slate grey and aged paper, warm/cold light relationship, vignette and detail density. Do NOT copy the specific layouts of the earlier scenes.

16:9 widescreen, the interior of Zhang Longju's home in Pushe/Shaanxi in the ninth year of Daye, at night during an epidemic. Eye-level camera. No people, animals, dragon, spirits or text. A poor minor official's sickroom: several low straw mats/wooden beds side by side with old quilts; medicine bowls, a small medicine brazier, cloths and clay jars nearby; aged paper windows half-open, cold moonlight leaking through; a low charcoal brazier in a corner; a wooden table with an empty open mirror case, old scrolls or notes; visible timber beams, paper windows, wooden floor and worn lacquer. Leave clear areas for two overlaid characters and investigation points; do not clutter the center and foreground with tall objects.

Lighting: cold blue moonlight and faint violet-grey mist creep in by the window, with a dim warm red glow from the charcoal brazier. Low-key, cold, feverish, with a slight dreamlike suspension, yet still a believable ancient interior. Not a palace, not a heavenly realm, not a modern hospital; preserve wood, paper and ink-wash layers in shadow. No people, no dragon, no spirit in the background image itself.
```

### 负面提示词

```text
people, person, patient, figure, face, hands, dragon, serpent, spirit, ghost, monster, animal, bright daylight, harsh sunlight, overexposed, HDR, high saturation, neon, heavenly palace, temple, modern hospital, modern furniture, electric light, copied songshan-hall layout, copied lifu-attic layout, copied lushan-cottage layout, text, Chinese characters, calligraphy, seal, signature, watermark, logo, UI, frame, border, puzzle grid
```

---

## 4. 人物通用要求

以下人物立绘都按 **2:3、832×1248、全身、透明 PNG（或先出中性灰底图再抠）** 制作。  
光向统一为**右侧暖灯、左侧冷月/冷雾**，低饱和墨色，比例半写实，纸本笔触。不要复用现有山公、毛生、苏宾、三位李家女儿的脸；服装颜色要能互相区分。

---

## 5. 张琦（P1，建议制作）

**目标文件**：`public/assets/objects/zhang-qi.png`  
**用途**：第二回张琦宅主人、张女之父。

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位约五十岁的宋汴普通人家主人张琦：清瘦，面色愁苦，眉间有熬夜的疲色，头发花白束成简单发髻，穿洗得发旧的灰褐与深青粗布长衫，宽袖，腰间系旧布带，双手拢在身前，姿态拘谨而忧愁。身体略朝画面右侧，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青、旧纸和一点暗褐，低饱和；枯笔飞白、纸本质感；右侧暖琥珀灯光轮廓，左侧冷灰夜色补光，低照度暗调，衣褶磨损细致；不是妖怪，不是神仙，不要夸张表情。头顶到脚底完整入画，人物居中，脚底留少量空白；纯色均匀的中性灰背景，无场景、无地面、无家具、无投影、无道具、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Zhang Qi, a Song/Bian commoner householder in his fifties: lean, worried, fatigued brows, greying hair tied in a simple topknot, wearing faded coarse grey-brown and dark slate-blue long robes with wide sleeves and an old cloth belt, hands gathered in front of him, reserved and anxious. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, aged paper and dull brown; dry-brush texture, paper grain; warm amber lamp rim from the right, cold grey night fill from the left, low-key lighting, detailed worn fabric folds; not a monster, not a deity, no exaggerated expression. Full figure from head to toe, centered, small margin under the feet; pure uniform neutral medium-grey background, no scenery, floor, furniture, cast shadow, props or text.
```

负面词：`text, watermark, modern clothes, glasses, bright colors, neon, 3D render, photo, anime, two people, monster, glowing eyes, cropped head, cropped feet`

---

## 6. 张女（P0）

**目标文件**：`public/assets/objects/zhang-daughter.png`  
**用途**：第二回病女张女，夜哭怪病的核心证人。

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位十六七岁的少女张女：身量纤细，脸色苍白，眼下有久病不愈的淡青，头发简单束起，几缕碎发垂在脸侧；穿素净的月白/淡灰青内衫与旧布裙，外披一件宽松的灰蓝薄外衣，肩上搭着旧披帛，双手轻轻抱着自己的手臂，像夜里怕冷；神情困倦、虚弱，但眼神清醒。身体略向画面右侧，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青、月白和旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖灯轮廓，左侧冷月补光，低照度暗调，布料轻薄，病态但不恐怖、不血迹、不妖化。头顶到脚底完整入画，人物居中，脚底留少量空白；纯色均匀的中性灰背景，无场景、无地面、无床、无家具、无投影、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Zhang's daughter, a frail girl of sixteen or seventeen: slender, pale, faint bruised shadows of chronic illness under her eyes, hair simply tied with loose wisps by her cheeks; plain moon-white/pale grey-green inner robe and worn cloth skirt, a loose grey-blue outer jacket and an old shawl over her shoulders, arms gently crossed as if cold at night; tired, weak, but clear-eyed. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, moon white and aged paper; dry-brush texture, paper grain; warm lamp rim from the right, cold moonlight fill from the left, low-key lighting, fine thin fabric, ill but not horrifying, no blood, no monster features. Full figure from head to toe, centered, small margin under feet; pure uniform neutral medium-grey background, no scenery, floor, bed, furniture, cast shadow or text.
```

负面词：`text, watermark, gore, blood, corpse, ghost, monster, fox ears, tail, bright colors, neon, 3D render, photo, anime, cropped head, cropped feet, bed, furniture, extra limbs`

---

## 7. 戴冠郎（P0，镜中老雄鸡）

**目标文件**：`public/assets/objects/spirit-rooster.png`  
**用途**：第二回镜中精怪；老雄鸡的灵影，鸡冠如戴冠。

```text
中国古代志怪水墨风2D游戏镜中精怪贴图，一只老雄鸡的精魂“戴冠郎”：体型如一只年久的雄鸡，灰褐色旧羽凌乱蓬松，鸡冠赤红饱满、形状像戴着一顶小冠；喙与爪苍老，尾羽如散开的墨烟，眼神清亮而疲惫，不是凶恶的鸡妖。身体半凝实，边缘化作枯笔飞白、墨烟和细碎冷光，只有轮廓与眼睛清楚；冷白、青灰、幽蓝的镜光从羽毛边缘透出，整体墨黑、炭灰、灰青，少量暗赤红鸡冠作为唯一暖色点缀。主体居中，约占画面高度八成，四周留空；2D手绘、纸本质感、安静而志怪，不要獠牙、不要人形鸡脸、不要卡通、不要恐怖表情。纯色均匀的中性灰背景，无场景、无地面、无家具、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game mirror-spirit sprite: the spectral old rooster "Daiguan Lang". A large old rooster with shabby grey-brown feathers, a full dark crimson comb shaped like a small crown, an aged beak and claws, tail feathers dissolving into ink smoke, bright but weary eyes; not a vicious chicken demon. Only half-solid, its edges dissolving into dry-brush strokes, ink smoke and fine cold sparks, with cold white, slate-grey and blue mirror light around the feather rims; palette of ink black, charcoal and slate grey, with the dark crimson comb as the only warm accent. Centered, about 80% of canvas height, clear margins. 2D hand-painted, rough paper texture, quiet and uncanny; no fangs, no human-like chicken face, no cartoon, no horror expression. Flat uniform neutral medium-grey background, no scenery, floor, furniture or text.
```

负面词：`text, watermark, cute cartoon, chibi, horror, gore, fangs, blood, human face, man, woman, demon king, fire, bright saturated colors, neon, 3D render, photo, anime, cropped comb, cropped tail, extra legs, background scene`

---

## 8. 程雄（P1，建议制作）

**目标文件**：`public/assets/objects/cheng-xiong.png`  
**用途**：第四回程雄宅主人，收寄鹦鹉之人。

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位约四十多岁的长乐坡普通人家主人程雄：身形结实，面色偏褐，眉目直率而有些不安，头发随意束起，穿旧褐与深灰粗布长衫，宽袖，腰间系旧布带，双手自然垂在身前或拢在袖中，姿态朴实拘谨。身体略朝画面右侧，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青、旧纸和暗褐，低饱和；枯笔飞白、纸本质感；右侧暖灯轮廓，左侧冷灰暮色补光，低照度暗调，粗布磨损细致；不是妖怪，不是道士，不是官员，不要夸张表情。头顶到脚底完整入画，人物居中，脚底留少量空白；纯色均匀的中性灰背景，无场景、无地面、无家具、无投影、无道具、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Cheng Xiong, a common householder of Chang'an Slope in his forties: sturdy, sun-darkened, straightforward brows with a trace of unease, hair loosely tied up, wearing worn brown and dark grey coarse robes with wide sleeves and an old cloth belt, hands resting naturally in front or tucked into his sleeves, plain and reserved. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, aged paper and dark brown; dry-brush texture, paper grain; warm lamp rim from the right, cold grey dusk fill from the left, low-key lighting, coarse fabric wear; not a monster, not a Daoist, not an official, no exaggerated expression. Full figure from head to toe, centered, small margin under feet; pure uniform neutral medium-grey background, no scenery, floor, furniture, cast shadow, props or text.
```

负面词：`text, watermark, modern clothes, glasses, official hat, rich silk robe, bright colors, neon, 3D render, photo, anime, two people, monster, glowing eyes, cropped head, cropped feet`

---

## 9. 鹦鹉·人形（P0）

**目标文件**：`public/assets/objects/yingwu.png`  
**用途**：第四回鹦鹉的婢女人形，王度旧忆中的核心人物。

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位约二十岁的婢女鹦鹉：身量纤细，气质端丽而安静，脸色略苍白，眉眼清秀，眼中带着早已知道结局的倦意；乌发简单束成低髻，插一根旧木簪，鬓边留几缕碎发；穿素净的月白/浅灰青交领长衫与旧布裙，外罩一件洗旧的灰蓝短襦，腰间系淡青布带，双手交叠在身前，姿态恭顺；不要狐耳、狐尾、兽牙或媚态。身体略朝画面右侧，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青、月白与旧纸色，低饱和；枯笔飞白、纸本质感；右侧暖灯轮廓，左侧冷月补光，低照度暗调，衣料轻薄，安静、清澈、略带哀意；不是妖怪，不是神仙，不要恐怖。头顶到脚底完整入画，人物居中，脚底留少量空白；纯色均匀的中性灰背景，无场景、无地面、无家具、无投影、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Yingwu, a maid of about twenty: slender, quiet, understated beauty, slightly pale, delicate brows and eyes carrying the weariness of someone who already knows her ending; dark hair in a simple low bun with an old wooden hairpin and a few loose wisps; plain moon-white/pale grey-green crossed-collar long robe and worn cloth skirt, a faded grey-blue short jacket and pale teal sash, hands folded in front, demure. No fox ears, tail, fangs or seductive makeup. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, moon white and aged paper; dry-brush texture, paper grain; warm lamp rim from the right, cold moonlight fill from the left, low-key lighting, fine fabric, quiet, clear and slightly sorrowful; not a demon, not a deity, no horror. Full figure from head to toe, centered, small margin under feet; pure uniform neutral medium-grey background, no scenery, floor, furniture, cast shadow or text.
```

负面词：`text, watermark, fox ears, fox tail, fangs, seductive expression, heavy makeup, bright colors, neon, 3D render, photo, anime, chibi, monster, two people, cropped head, cropped feet, extra limbs, furniture, bed`

---

## 10. 鹦鹉老狸（P0，镜中真形）

**目标文件**：`public/assets/objects/spirit-fox.png`  
**用途**：第四回镜中精怪；千岁老狸，鹦鹉的真形。

```text
中国古代志怪水墨风2D游戏镜中精怪贴图，一只千岁老狸的真形：形似年久的灰白狐/狸，身形修长，脊背微拱，长尾轻柔盘绕在身侧，头部如年长的狐，耳尖略钝，毛发灰白夹深灰，面容清瘦有岁月感，眼神清明、温和而疲惫，带着将行的安静；身体伏卧或半坐，姿态自然；不是凶兽，不是九尾妖魔，不是卡通狐狸，不要獠牙、血、惊悚表情。身体只凝实一半，边缘化作枯笔飞白、墨烟和细碎冷光，冷白、淡蓝、青灰的镜光从毛发轮廓透出；整体墨黑、炭灰、灰青、旧纸白，低饱和。主体居中，约占画面高度八成，四周留空；2D手绘、纸本质感、安静而略带悲悯；纯色均匀的中性灰背景，无场景、无地面、无家具、无道具、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game mirror-spirit sprite: the true form of Yingwu, a thousand-year-old fox/li. An aged grey-white fox-like creature with a long supple body, slightly arched back, long tail gently coiled beside it, an elderly fox head with slightly blunted ears, coarse grey-white fur mixed with dark grey, a lean face marked by age, bright, gentle, tired eyes and the quiet air of one who is leaving; resting or half-sitting naturally. Not a savage beast, not a nine-tailed demon, not a cartoon fox, no fangs, blood or horror expression. Only half-solid, edges dissolving into dry-brush strokes, ink smoke and fine cold sparks, with cold white, pale blue and slate-grey mirror light glowing from fur rims; palette of ink black, charcoal, slate grey and aged paper white, low saturation. Centered, about 80% of canvas height, clear margins. 2D hand-painted, rough paper texture, quiet and slightly sorrowful. Flat uniform neutral medium-grey background, no scenery, floor, furniture, props or text.
```

负面词：`text, watermark, nine tails, multiple tails, sexy fox woman, human face, fangs, blood, gore, horror, fierce beast, bright colors, neon, 3D render, photo, anime, cute cartoon, cub, background scenery, cropped tail, extra legs`

---

## 11. 张龙驹（P0）

**目标文件**：`public/assets/objects/zhang-longju.png`  
**用途**：第五回紫珍旧梦中的张龙驹，蒲陕小吏，持镜夜照病家之人。

```text
中国古代志怪水墨风2D游戏角色贴图，全身立姿，一位约二十七八岁的年轻小吏张龙驹：身形清瘦，面容清正而疲惫，眼下有熬夜和忧心的阴影，头发束成简单发髻，穿深青/灰蓝色旧官差长衫，外罩灰褐旧裯，宽袖，腰间系旧皮带或布带，双手自然垂在身前，微微前倾，像刚照看完病人。身体略朝画面右侧，面向镜头，平视机位。半写实比例，墨黑、炭灰、灰青、旧纸和暗褐，低饱和；枯笔飞白、纸本质感；右侧暖药炉轮廓，左侧冷月/冷雾补光，低照度暗调，布料朴素有磨损；不是妖怪，不是官员华服，不是神仙，不要夸张表情。头顶到脚底完整入画，人物居中，脚底留少量空白；纯色均匀的中性灰背景，无场景、无地面、无床、无家具、无投影、无道具、无文字。
```

```text
Chinese dark-fantasy ink-wash illustration, hand-painted 2D game character sprite, full-body standing portrait of Zhang Longju, a young minor clerk of about twenty-seven: lean, upright and tired, with the shadows of sleeplessness and worry under his eyes, hair in a simple topknot, wearing a dark teal/slate-blue old clerk's long robe under a worn grey-brown outer jacket, wide sleeves, an old leather or cloth belt, hands resting in front, leaning slightly forward as if he has just finished tending the sick. Body turned slightly toward the right side of the frame, facing the viewer, eye-level camera. Semi-realistic proportions, muted palette of ink black, charcoal, slate grey, aged paper and dark brown; dry-brush texture, paper grain; warm medicine-brazier rim from the right, cold moonlight/mist fill from the left, low-key lighting, plain worn cloth; not a monster, not an official in rich robes, not a deity, no exaggerated expression. Full figure from head to toe, centered, small margin under feet; pure uniform neutral medium-grey background, no scenery, floor, bed, furniture, cast shadow, props or text.
```

负面词：`text, watermark, modern clothes, glasses, rich official hat, bright colors, neon, 3D render, photo, anime, two people, monster, glowing eyes, cropped head, cropped feet, bed, furniture`

---

## 12. 交付文件清单

按顺序生成后，放进下表的最终路径；如果先生成中性灰底原图，也请保留原文件，我会统一抠图、裁切并把原图备份到 `art-source/`。

| 优先级 | 最终文件 | 说明 |
| --- | --- | --- |
| P0 | `public/assets/backgrounds/zhangqi-house.png` | 张琦宅，第二回 |
| P0 | `public/assets/backgrounds/yingwu-house.png` | 程雄宅，第四回 |
| P0 | `public/assets/backgrounds/zizhen-dream.png` | 蒲陕张龙驹家，第五回旧梦 |
| P0 | `public/assets/objects/zhang-daughter.png` | 张女 |
| P0 | `public/assets/objects/spirit-rooster.png` | 戴冠郎（镜中老雄鸡） |
| P0 | `public/assets/objects/yingwu.png` | 鹦鹉人形 |
| P0 | `public/assets/objects/spirit-fox.png` | 千岁老狸（镜中） |
| P0 | `public/assets/objects/zhang-longju.png` | 张龙驹 |
| P1 | `public/assets/objects/zhang-qi.png` | 张琦 |
| P1 | `public/assets/objects/cheng-xiong.png` | 程雄 |

复用现有素材：`lushan-cottage.png`、`su-bin.png`、`spirit-zizhen.png`、`ancient-mirror-empty.png`、古镜两张贴图。BGM 另见五首音频文件。

## 13. 验收要点

- 三张新背景同时导入三张旧背景作参考，放在一起像同一套画；没有复制三关构图。
- 背景无人、无动物、无龙、无神怪、无文字、无 UI、无水印。
- 人物为全身立绘，脚底完整，不裁头脚；人物和精怪的光向、纸本颗粒与旧素材一致。
- 戴冠郎能一眼认出是“老雄鸡”，但带有诡异冷光；不要画成怪物或卡通鸡。
- 老狸能一眼认出是灰白老狐/狸，疲倦、清明的眼神比爪牙更突出；不要九尾妖狐或性感狐女。
- 所有图保留灰底原图与最终透明图，便于二次裁切与定位。
