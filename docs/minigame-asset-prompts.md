# 定影小关卡 · 新素材清单与 AI 生成提示词

> 用途：实现 `docs/spirit-minigames.md` 中已定稿的七只妖精定影小关卡 + 第五回“归梦·合镜”送别。
> 原则：现有素材尽量复用；真正建议新出的只有 **5 张图**。其余机关道具用 CSS / SVG 绘制，不占用 AI 出图资源。
> 调查点名称保持现状，不改。
>
> 注：第四回老狸已改为「五线解结」；本页中的四张旧梦卡属于 v0.7 旧版「旧梦归位」设计，新素材清单见 `fox-red-thread-asset-prompts.md`。

## 一、复用与新增清单

| 回目 | 妖精 / 小关卡 | 直接复用 | 需要新出的图 | 说明 |
| --- | --- | --- | --- | --- |
| 第一回 | 山公「照异」 | `visitor-shan.png`、`visitor-shan-awake.png`、`songshan-hall.png` | **`shan-capture.png`** | 需要一张“人形还未完全破裂、四处破绽（长臂、肩头白毛、袖中白毛、卷指）已可见”的半显形立绘 |
| 第一回 | 毛生「引水」 | `visitor-mao-awake.png`、`songshan-hall.png` | 无 | 石槽、水流用 SVG / CSS 绘制 |
| 第二回 | 戴冠郎「围鸡」 | `spirit-rooster.png` | 无 | 六边形棋盘、旧封与封子用 CSS 绘制 |
| 第三回 | 守宫「拼影」 | `spirit-gecko.png` | 无 | 由现有守宫贴图裁成方图，切成 3×3 滑块 |
| 第三回 | 鼠狼「倒茶」 | `spirit-weasel.png`、`lifu-attic.png` | 无 | 茶海、中盏、小盏、壁孔用 SVG / CSS 绘制 |
| 第三回 | 硕鼠「镜光打地鼠」 | `spirit-rat.png`、`lifu-attic.png` | 无 | 墙脚暗孔用 CSS / SVG 叠加 |
| 第四回 | 千岁老狸「旧梦归位」 | `spirit-fox.png`、`yingwu.png`、`yingwu-house.png` | **旧梦卡 4 张** | 她的四段旧影需要四张可比对、可排序的叙事卡 |
| 第五回 | 紫珍「归梦·合镜」 | `zizhen-dream.png`、`spirit-zizhen.png`、`zhang-longju.png`、`ancient-mirror-empty.png` | 无（可选另加四张梦境卡） | 先用现有背景与立绘拼四张梦境卡；合镜直接用 `ancient-mirror-empty.png` |

### 新出图文件命名

- `shan-capture.png`
- `memory-fox-1-chen.png`
- `memory-fox-2-chai.png`
- `memory-fox-3-li.png`
- `memory-fox-4-cheng.png`

建议原始文件先放在 `art-source/minigames/`，接入时会处理透明底、裁切和压缩。

## 二、统一规格

| 项目 | 规格 |
| --- | --- |
| 山公半显形立绘 | **2:3 竖幅**，全身居中；透明 PNG，若工具不支持透明底则用纯深灰底；至少 832×1248，越大越好 |
| 旧梦卡 4 张 | **3:4 竖幅**，至少 768×1024；图内不要文字、编号、边框；四张色调统一 |
| 通用要求 | 不要水印，不要签名，不要现代物品，不要血腥；人物面容可中景/侧脸/剪影，避免把重点放在面部特写上 |
| 输出格式 | PNG 优先；JPG 也可以，后续统一处理 |

**推荐垫参考图**：

- 山公：`public/assets/objects/visitor-shan.png`、`visitor-shan-awake.png`，保持同一个人物与水墨质感。
- 旧梦卡：整体画风以 `yingwu.png`（人物）和 `yingwu-house.png`（环境、暗调、暖灯与旧纸质感）为准，是偏写实的古风数字绘画带水墨肌理，不是纯黑白写意水墨。

### 四张旧梦卡的具体参考图

| 卡牌 | 风格/场景参考 | 人物参考 | 只借什么 |
| --- | --- | --- | --- |
| 陈思恭义女 | `yingwu-house.png` | `yingwu.png`（女子）；`visitor-shan.png`（年长书生，仅借年龄感与衣袍） | 女子保持 `yingwu` 的发髻、素色衣裙；老书生不要照抄山公的脸和姿势。`spirit-fox.png` 可只用于檐下那抹白狐墨影 |
| 柴华之妻 | `yingwu-house.png` | `yingwu.png`（女子）；`zhang-longju.png`（青年男子，仅借年轻男子气质与衣袍） | 暖灯、木桌、陶酒壶；不要出现现代餐具 |
| 被李无傲劫走 | `yingwu-house.png` + `lushan-cottage.png`（远山与暮色） | `yingwu.png`（女子）；`cheng-xiong.png` 或 `zhang-qi.png`（粗犷男子，仅借身形与旧袍） | 只做远山古道的冷灰暮色与半剪影；不要画成兵刃相向或血腥场面 |
| 留在程雄家 | `yingwu-house.png` + `zhangqi-house.png`（乡村木屋与门口） | `yingwu.png`（女子）；`cheng-xiong.png`（年长屋主） | 屋主可接近 `cheng-xiong` 的旧袍与年龄感；不要照抄原立绘的站姿 |

**用参考图时的注意**：

- 如果工具区分风格参考与人物参考：优先把 `yingwu-house.png` 作为风格参考，`yingwu.png` 作为人物参考；男子参考图只用来锁定服装和年龄感。
- 如果工具只支持 1–2 张参考图：先用 `yingwu.png` 保住同一位女子，再用文字提示控制场景；只有生成第三、四张时才加入男子参考图。
- 参考图不要超过 2–3 张，否则画面容易被原图构图带偏。
- 旧梦卡不是“同一张图换滤镜”，但同一位女子的衣服、发型和画风必须一致；四张放进游戏后要像同一场旧梦里的四段记忆。

## 三、共通风格与负向提示词

### 中文风格词

```text
古风志怪游戏美术，中国水墨结合工笔人物，旧宣纸肌理，暗青灰、墨黑与暖灯黄，低饱和，笔触细腻，气氛安静克制，略带灵异感；不要现代元素，不要文字，不要水印，不要边框。
```

### English style tags

```text
Ancient Chinese ink-wash supernatural game art, ink and light color wash, aged xuan paper texture, muted slate-gray and dark teal palette, warm amber lamplight, low saturation, soft dry-brush detail, quiet restrained eerie atmosphere, no text, no watermark, no border.
```

### 共通负向提示词

```text
text, Chinese characters, calligraphy, watermark, signature, border, frame, UI, modern clothing, modern buildings, modern objects, guns, neon, sci-fi, cartoon, anime, 3D render, western fantasy, bright saturated colors, gore, blood, extra limbs, deformed hands, duplicate faces
```

---

## 四、山公「照异」半显形立绘

**用途**：点击进入“照异”小关卡后的主图。玩家在图上找四处破绽——长臂、肩头白毛、袖中白毛（被袖口遮住的手）、卷指；找齐后再切换到现有 `visitor-shan-awake.png` 的白猿真形。

### 中文提示词

```text
古风志怪游戏角色立绘，2:3 竖幅，全身居中，纯深灰背景或透明背景，无场景、无地面阴影。一位清瘦高个的老者，穿深灰旧袍，面容仍大体像人，神情温和而疲惫；伪装正在破裂：一侧衣袖下露出异常修长的苍白手臂，另一只手垂在袖外，手指过长、指节微蜷如爪；领口和袖口钻出成簇白色长毛，眉骨与眼窝有淡淡白毛。身边有一层淡青灰墨烟。人物仍保持人形，不要完全变成白猿，不要獠牙，不要血，不要兵器，不要现代服饰。中国水墨结合工笔人物，旧宣纸肌理，暗青灰、墨黑与暖灯黄，低饱和，笔触细腻，气氛安静克制。
```

### English prompt

```text
Ancient Chinese ink-wash supernatural game character asset, 2:3 vertical, full-body, centered, isolated on transparent or flat dark-gray background, no scenery, no ground shadow. A tall, thin elderly man in a worn dark-gray robe, face still mostly human, calm and weary. His human disguise is breaking: one sleeve reveals an unnaturally long pale arm; the other hand hangs outside the sleeve with elongated, slightly curled claw-like fingers; tufts of white ape fur emerge from collar and cuffs; faint white fur along the brow and eye sockets. Thin blue-gray ink smoke around him. Still mostly human, not fully transformed into a white ape, no fangs, no blood, no weapons, no modern clothing. Chinese ink-wash with fine brushwork, aged xuan paper texture, muted dark teal/gray and warm lamplight, low saturation, quiet restrained atmosphere.
```

**生成注意**：四处破绽要看得见但不需要非常夸张；如果 AI 把四处都藏起来或直接把人物画成白猿，需要重出。生成后可裁成上身或全身，但保留四处位置，尤其要确保中间袖口露出的手也有白毛。

### 与现有形象的一致性

**需要一致。** `shan-capture.png` 是“山公还没完全破形”的过渡立绘，不是一个新老头。玩家刚在事件里见过 `visitor-shan.png`，如果小关卡里换了一张脸，会很明显地出戏。

- **必须保持一致**：脸型、年龄感、发髻、白须、深灰旧袍、清瘦高个的体型、画风与色调；要让玩家一眼认出还是同一位客人。
- **可以变化**：姿势不必和原立绘完全一样。原立绘是拢袖，过渡图可以让一侧袖子空垂、另一只手从袖口露出；脸可以加极淡的白毛和更深的眼窝。
- **不要变化**：不要变成另一张更年轻/更凶的脸；不要变成完整的白猿；不要把白须改成黑色；不要换衣服颜色和款式。

**推荐做法：以现有立绘为基底做图生图/局部重绘，而不是纯文生图。**

1. 主参考图只放 `visitor-shan.png`，保住人物身份与服装。
2. 细节参考放 `visitor-shan-awake.png`，只借白毛、长臂、爪指和墨烟，不借它的脸。
3. 用蒙版只重绘：一侧袖口、领口、垂出的手、眉骨/眼窝；脸部和袍子的其余部分尽量保留原样。
4. 如果工具支持“人物一致性/角色参考”，把两张原立绘作为同一角色参考；生成后先检查“像不像同一个人”，再检查四处破绽。

**图生图补充提示词（中文）**

```text
保持参考图 visitor-shan.png 中同一位老者的人物身份、脸型、发髻、白须、体型、深灰旧袍和画风不变，只让他的伪装开始破裂：一侧衣袖下露出异常修长的苍白手臂，另一只手从袖口垂出，手指过长、指节微卷如爪；领口与袖口钻出少量白色长毛，眉骨和眼窝有淡淡白毛。仍保持人形，不要完全变成白猿。白毛、长臂与墨烟的质感参考 visitor-shan-awake.png。2:3 竖幅全身，透明或纯深灰背景，无场景、无地面阴影。
```

**图生图补充提示词（English）**

```text
Keep the exact same elderly man from the reference image visitor-shan.png: same face, age, topknot, white beard, tall thin build, worn dark-gray robe and art style. Only let the human disguise begin to break: one sleeve reveals an unnaturally long pale arm; the other hand hangs outside the sleeve with elongated, slightly curled claw-like fingers; a small amount of white ape fur emerges from collar and cuffs; faint white fur around brow and eye sockets. Still mostly human, not fully transformed into a white ape. Use visitor-shan-awake.png only as reference for white fur, long arm, claw-like fingers and ink smoke, not for the face. 2:3 vertical full-body, transparent or flat dark-gray background, no scenery, no ground shadow.
```

---

## 五、千岁老狸「旧梦归位」四张旧梦卡

**用途**：排序小关卡的四个可拖动卡片。四张图不要带文字；名称与年份用游戏里的 UI 标签叠上去。

**统一要求**：四张中都是同一位年轻女子，素色浅灰白衣，简单低发髻；人物中景，面孔不强调，画面更像“旧梦残影”。四张之间用季节/光线区分情绪，但保持同一画风。

### 1. 陈思恭义女 · `memory-fox-1-chen.png`

**中文提示词**

```text
古风志怪叙事卡牌插画，3:4 竖幅，中国水墨与淡彩，旧宣纸肌理，暗青灰与暖灯黄，低饱和。秋日黄昏，一座古代小院门前，一位穿浅灰白素衣、梳简单低发髻的年轻女子低头行礼，手里抱着一个小包袱；一位年长的书生模样的人站在门口，抬手相迎。女子面容清秀但不过分特写；人物中景。檐下阴影里有一抹极淡的白狐墨影。气氛温和、带一点寄人篱下的怜惜。不要文字、不要边框、不要现代物品。
```

**English prompt**

```text
Ancient Chinese ink-wash narrative card illustration, 3:4 vertical, muted grey-blue and warm amber, aged xuan paper, soft dry-brush and light color wash. Autumn dusk at the gate of a small ancient Chinese courtyard. A young woman in a plain pale grey-white robe, simple low bun, holding a small bundle, bows slightly. An elderly scholar in a simple robe stands in the doorway, raising a hand to welcome her. Figures at medium distance, calm tender mood with a trace of pity. A faint white-fox ink shadow hides in the shadow of the eaves. No text, no frame, no modern objects.
```

### 2. 柴华之妻 · `memory-fox-2-chai.png`

**中文提示词**

```text
古风志怪叙事卡牌插画，3:4 竖幅，中国水墨与淡彩，旧宣纸肌理，暗青灰与暖灯黄，低饱和。夜晚，一间简陋但温暖的古代农舍里，一位穿浅灰白素衣的年轻女子与一位青年男子隔着小木桌相对而坐；桌上有一盏油灯、两只酒盏和一只旧酒壶。女子发髻简单，神情放松；青年男子侧脸看她。窗外夜色很深。人物中景，暖黄灯光，安静的新婚生活感，带一点旧梦般的朦胧。不要文字、不要边框、不要现代物品。
```

**English prompt**

```text
Ancient Chinese ink-wash narrative card illustration, 3:4 vertical, muted grey-blue and warm amber, aged xuan paper, soft dry-brush and light color wash. Night inside a humble but warm ancient Chinese farmhouse. A young woman in a plain pale grey-white robe and simple low bun sits across a small wooden table from a young husband; two wine cups, an old wine pot, and an oil lamp between them. She is relaxed; he looks at her in profile. Deep night outside the window. Figures at medium distance, warm lamplight, quiet domestic intimacy, slightly dreamlike. No text, no frame, no modern objects.
```

### 3. 被李无傲劫走 · `memory-fox-3-li.png`

**中文提示词**

```text
古风志怪叙事卡牌插画，3:4 竖幅，中国水墨与淡彩，旧宣纸肌理，低饱和，冷灰蓝暮色。荒山古道上，一个披旧斗篷的粗犷男子带着一位素衣女子离开；女子回头望向远处，衣袖与头发被风吹起；远处有旧马车与荒山的轮廓。人物中景或半剪影，气氛紧张、苍凉，但不画直接暴力、不画血迹、不画绳索捆绑。不要文字、不要边框、不要现代物品。
```

**English prompt**

```text
Ancient Chinese ink-wash narrative card illustration, 3:4 vertical, muted grey-blue palette, aged xuan paper, soft dry-brush and light color wash. On a bleak mountain road at dusk, a rough man in an old cloak leads a young woman in a plain pale robe away. She looks back over her shoulder, sleeves and hair blown by the wind. Faint outlines of an old cart and barren hills in the distance. Figures at medium distance or partial silhouette; tense, desolate, but no direct violence, no blood, no ropes. No text, no frame, no modern objects.
```

### 4. 留在程雄家 · `memory-fox-4-cheng.png`

**中文提示词**

```text
古风志怪叙事卡牌插画，3:4 竖幅，中国水墨与淡彩，旧宣纸肌理，冷蓝暮色与门口一点暖灯。一座乡间宅院门口，一位年长的屋主打开木门，收留一位披着旧斗篷、抱着小包袱的年轻女子；女子脸色疲惫，仍能看出浅灰白素衣与简单发髻；远处道路上一个男子的背影正渐渐走远。门口油灯发出微弱暖光，整体偏冷蓝，气氛疲惫、苍凉。人物中景，不要文字、不要边框、不要现代物品。
```

**English prompt**

```text
Ancient Chinese ink-wash narrative card illustration, 3:4 vertical, aged xuan paper, soft dry-brush and light color wash, cold blue dusk with one warm lamp at the door. At the doorway of a modest country house, an older householder opens the wooden door and receives a tired young woman in a plain pale robe, wrapped in an old travel cloak and carrying a small bundle. In the distance, the back of a man is walking away down the road. The lamp at the door is a small warm point; the overall tone is cold blue. Figures at medium distance, weary desolate mood. No text, no frame, no modern objects.
```

---

## 六、第五回“归梦·合镜”说明

按定稿，第五回不做降服，不做战斗，因此不强制新出图片：

- 四张因果卡可直接用现有素材拼：
  - `zizhen-dream.png`：蒲陕旧梦的空间；
  - `ancient-mirror-empty.png`：空镜匣；
  - `zhang-longju.png`：张龙驹；
  - `spirit-zizhen.png`：紫珍。
- “归梦”文字顺序按定稿：**蒲陕大疫 → 张龙驹持镜夜照病家 → 紫珍托梦请王公停镜 → 后月病愈**。
- “合镜”使用现有 `ancient-mirror-empty.png`，用 CSS 做镜面收光、镜匣合拢，不需要新图。

如果之后想让“归梦”也有四张专属画牌，可以随时补，但这不是本轮开工的前置素材。

## 七、交付方式

1. 将上述 5 张图放到 `art-source/minigames/`。
2. 尽量保留原图最高分辨率，不必自己裁成游戏尺寸。
3. 透明底出不来就交深灰纯色底版本，我来抠图。
4. 旧梦卡四张请保持 3:4、同一画风；图内不要带文字与边框。
5. 我会把处理后的文件放入 `public/assets/objects/` 并接入小关卡。
