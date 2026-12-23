# 老狸红线关 · 五段旧梦背景与人物立绘提示词

> 用途：第四回「鹦鹉旧事」新玩法。镜中先出现被五根红线缠住的**老狸**；玩家依次解开五根线，分别进入五段身份旧梦。
> 五段身份：**华山松下老狸 → 陈思恭义女 → 柴华之妻 → 李无傲所携之人 → 鹦鹉**。
> 红线由程序用 SVG / Canvas（贝塞尔曲线、关键帧）绘制，**不要画进狐狸或人物立绘里**。
> 本轮不重画狐狸，也不重画程雄，不出现王度。

## 一、复用与新增

### 直接复用

| 素材 | 用途 |
| --- | --- |
| `objects/spirit-fox.png` | 五线尽解后回到镜中、化人前的狐形老狸；也用于「华山松下老狸」场景 |
| `capture/fox/fox-tied.png` | 用户提供的被缚老狸；镜中调查点与第一部分被缚场景共用 |
| `backgrounds/yingwu-house.png` | 第五段「鹦鹉」的场景背景（复用现有程雄家旧宅） |
| `objects/cheng-xiong.png` | 第五段「鹦鹉」场景中的程雄 |
| `objects/yingwu.png` | 第五段「鹦鹉」立绘（复用现有鹦鹉）；同时作为其它鹦鹉立绘的参考 |

### 实际新增

用户最终提供了 4 张纯背景与 6 张人物立绘；另两处按实际需要复用上表素材。

**四张纯背景（16:9，无人物、无动物、无文字）**

- `fox-bg-huashan.png`：华山松下老狸
- `fox-bg-chen.png`：陈思恭义女
- `fox-bg-chai.png`：柴华之妻
- `fox-bg-li.png`：李无傲所携之人

**另：用户提供的被缚狐狸**

- `fox-tied.png`：五根红绳缠住老狸，用作镜中调查点与第一部分「帮她解开红绳」的画面（896×1137）。

**六张人物立绘（2:3，透明背景，全身）**

- `chen-si-gong.png`：陈思恭
- `yingwu-daughter.png`：鹦鹉·陈思恭义女
- `chai-hua.png`：柴华
- `yingwu-wife.png`：鹦鹉·柴华之妻
- `li-wu-ao.png`：李无傲
- `yingwu-travel.png`：鹦鹉·李无傲所携之人

> 第五段「鹦鹉」不另出图：背景复用 `yingwu-house.png`，立绘复用 `yingwu.png`。

建议原始文件放在 `art-source/fox-red-thread/`。

---

## 二、统一规格

| 类型 | 规格 |
| --- | --- |
| 五张背景 | **16:9 横幅**，至少 1536×864，建议 1920×1080；**纯场景**，不要人物、动物、文字、边框、UI；中景与前景留出人物站位 |
| 人物立绘 | **2:3 竖幅**，至少 832×1248；透明背景；全身完整；若工具不支持透明底，用纯深灰底方便后期抠图 |
| 共同要求 | 不要水印、不要签名、不要现代物品、不要血腥、不要红绳（红绳由程序绘制） |
| 画风 | 偏写实的古风数字绘画，水墨与旧纸肌理；暗青灰、墨绿、灰褐、暖灯黄；低饱和、笔触细腻、安静克制 |

### 推荐参考图

- **五张背景的风格**：`assets/backgrounds/yingwu-house.png`、`zhangqi-house.png`、`lushan-cottage.png`；
  旧版旧梦卡的场景氛围可参考 `public/assets/capture/memory-fox-*.png`，但背景图必须去掉人物。
- **四位鹦鹉立绘**：`public/assets/objects/yingwu.png` 作为同一张脸、同一种画风的参考；只改变服装、发型细节、姿态与神态。
- **陈思恭**：`visitor-shan.png`（年长书生的年龄、衣袍质感）与 `su-bin.png`（读书人的气质）。
- **柴华**：`zhang-longju.png`（年轻男子的脸型、站姿与衣料）。
- **李无傲**：`cheng-xiong.png`（粗犷男子的体型、旧袍与风尘气）。
- **老狸**：`spirit-fox.png`；中央被缠形象不重新出图。

## 三、共通风格与负向提示词

### 背景风格（中文）

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字、无边框、无UI。中国水墨结合写实厚涂，旧宣纸与木石纹理，暗青灰、墨绿与暖灯黄，低饱和，层次细腻，气氛安静克制、略带旧梦感。中景与前景留出可站人的空地和清晰的地面透视，方便后期叠放人物立绘。
```

### Background style tags (English)

```text
Ancient Chinese supernatural game background, 16:9 horizontal, empty scene with no people, no animals, no text, no UI, no border. Chinese ink-wash with realistic painterly rendering, aged xuan paper and weathered wood/stone, muted dark teal, slate gray and warm amber lamplight, low saturation, detailed, quiet restrained old-dream atmosphere. Leave open standing space in the middle ground and foreground for later character sprites, clear ground perspective.
```

### 人物风格（中文）

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿，衣料、发髻、鞋履完整入画。中国水墨结合写实人物，笔触细腻，低饱和，气质克制。无文字、无边框、无场景、无地面阴影、无红绳、无武器、无血腥、无现代服饰。
```

### Character sprite style tags (English)

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance, complete clothing and shoes. Chinese ink-wash with realistic painterly detail, muted low-saturation palette, restrained mood. No text, no border, no scenery, no floor shadow, no red ropes, no weapons, no blood, no modern clothing.
```

### 背景负向提示词

```text
people, characters, human figures, animals, fox, text, Chinese characters, calligraphy, watermark, signature, border, frame, UI, modern clothing, modern buildings, modern objects, guns, neon, sci-fi, cartoon, anime, 3D render, western fantasy, bright saturated colors, gore, blood
```

### 立绘负向提示词

```text
background, scenery, floor, ground shadow, multiple people, duplicate faces, extra limbs, deformed hands, red ropes, rope, binding, weapons, armor, gore, blood, text, watermark, border, modern clothing, modern objects, anime, cartoon, 3D render
```

---

## 四、五张纯背景

### 1. 华山松下老狸 · `fox-bg-huashan.png`

**用途**：第一根红线后的旧梦；背景不画狐狸，老狸用 `spirit-fox.png` 叠在前面。

**参考图**：`lushan-cottage.png` 的远山与暮色；`spirit-fox.png` 只用于把握山野松林的气韵，不要把狐狸画进背景。

**中文**

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字。夜晚的华山松下：一棵巨大的古松斜伸在青石台旁，松下荒草与厚厚松针，远处山雾间露出古老府君庙的飞檐与一点冷灯；冷青蓝月色，松影斜落，薄雾在山间缓慢流过。左中景留出松下石台和可站人的空地，方便后期叠放老狸立绘。中国水墨结合写实厚涂，旧宣纸与木石纹理，暗青灰、墨绿、冷月白，低饱和，安静清冷。
```

**English**

```text
Ancient Chinese supernatural game background, 16:9 horizontal, no people, no animals, no text. A night scene under an ancient pine on Mount Hua: a huge old pine leans beside a mossy stone platform, pine needles and wild grass on the ground, and the distant eaves of an old mountain shrine with a single cold lamp emerge through mist. Cold blue-green moonlight, long pine shadows, thin drifting mountain fog. Leave an open stone platform in the left-middle ground for later character sprites. Chinese ink-wash with realistic painterly detail, aged xuan paper and weathered wood/stone, muted dark teal, forest green and cold moon-white, low saturation, quiet and cool.
```

### 2. 陈思恭义女 · `fox-bg-chen.png`

**参考图**：旧版 `memory-fox-1-chen.png` 的秋日小院与门前构图；`yingwu-house.png` 的木构民居质感。

**中文**

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字。秋日黄昏，古代读书人家的小院门前：木门半开，暖黄灯光从门内透出，檐下是青石台阶，阶边落着几片秋叶，院角有旧竹篱与几卷书、素色布衣；远处院墙与树影微微发暗。画面温和、清贫而安稳。中景留出门口与台阶旁的站位，方便后期叠放陈思恭与少女立绘。中国水墨结合写实厚涂，旧宣纸肌理，暗青灰、灰褐与暖灯黄，低饱和。
```

**English**

```text
Ancient Chinese supernatural game background, 16:9 horizontal, no people, no animals, no text. Autumn dusk at the gate of a modest scholar's courtyard: a wooden door half open, warm lamplight spilling from inside, blue stone steps with a few fallen autumn leaves, an old bamboo fence and a few scrolls and plain cloth at the corner. The mood is gentle, poor but safe. Leave open standing space around the doorway and steps for later character sprites. Chinese ink-wash with realistic painterly detail, aged xuan paper, muted slate gray, grey-brown and warm lamplight, low saturation.
```

### 3. 柴华之妻 · `fox-bg-chai.png`

**参考图**：旧版 `memory-fox-2-chai.png` 的灯下木桌与酒具构图；`zhangqi-house.png` 的旧木屋质感。

**中文**

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字。夜晚，一间简陋但温暖的古代农家屋内：木梁与旧窗，窗纸外是深蓝夜色；木桌上点着一盏油灯，灯旁摆着两只陶酒盏和一只旧酒壶，桌边有木凳，墙角放着旧木架和陶罐。暖黄灯光只照亮桌边一小片，四周安静、微暗。中景留出桌侧站人的位置，方便后期叠放柴华与女子立绘。中国水墨结合写实厚涂，旧宣纸与木纹肌理，暗青灰、灰褐与暖灯黄，低饱和。
```

**English**

```text
Ancient Chinese supernatural game background, 16:9 horizontal, no people, no animals, no text. Night inside a humble but warm old farmhouse: wooden beams and old lattice windows with deep blue night outside; a wooden table with a lit oil lamp, two earthen wine cups and an old wine pot, a wooden stool beside the table, old shelves and pottery jars in the corner. The amber lamplight reaches only the table area; the rest is quiet and dim. Leave open standing space beside the table for later character sprites. Chinese ink-wash with realistic painterly detail, aged xuan paper and old wood grain, muted slate gray, grey-brown and warm lamplight, low saturation.
```

### 4. 李无傲所携之人 · `fox-bg-li.png`

**参考图**：旧版 `memory-fox-3-li.png` 的荒山古道构图；`lushan-cottage.png` 的远山暮色。

**中文**

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字。冷灰暮色下的荒山古道：蜿蜒土路通向远处层叠的荒山，路边有一棵枯树和一座破旧驿亭，地面有旧车辙与碎石，风卷尘草；远处可见旧马车与荒村轮廓，天色低沉。画面苍凉、风尘仆仆，但不要画兵刃与血迹。中景留出道路与驿亭旁的站位，方便后期叠放李无傲与女子立绘。中国水墨结合写实厚涂，旧宣纸肌理，冷灰蓝、灰褐、暗土色，低饱和。
```

**English**

```text
Ancient Chinese supernatural game background, 16:9 horizontal, no people, no animals, no text. A bleak mountain road at cold dusk: a winding dirt path toward layered barren hills, a withered tree and a dilapidated roadside pavilion, old cart ruts and loose stones on the ground, windblown dust and dry grass; a distant old cart and ruined village silhouette. Desolate and travel-worn tone, but no weapons or blood. Leave open standing space by the road and pavilion for later character sprites. Chinese ink-wash with realistic painterly detail, aged xuan paper, muted cold grey-blue, grey-brown and dark earth tones, low saturation.
```

### 5. 鹦鹉（程雄家） · `fox-bg-yingwu.png`

**参考图**：旧版 `memory-fox-4-cheng.png` 的冷雨门口构图；`yingwu-house.png` 的程雄家木构与门窗。不要出现王度。

**中文**

```text
古风志怪游戏场景底图，16:9 横幅，无人、无动物、无文字。夜里程雄家旧宅的内室：木格窗与半开的旧门，窗外是深蓝夜色；案上搁着一只旧镜匣和两只茶盏，旁边有一盏油灯，墙上挂着旧画，竹帘被风轻轻掀起。光线偏冷，只在案边留一小片暖灯；气氛安静、疲惫，像在等人把话说完。不要画王度。中景留出案前和门边的站位，方便后期叠放鹦鹉与程雄立绘。中国水墨结合写实厚涂，旧宣纸与木纹肌理，暗青灰、灰褐与微弱暖灯，低饱和。
```

**English**

```text
Ancient Chinese supernatural game background, 16:9 horizontal, no people, no animals, no text. Night in the inner room of Cheng Xiong's old house: wooden lattice windows and a half-open old door, deep blue night outside; an old mirror box and two tea cups on the table with an oil lamp nearby, an old painting on the wall, a bamboo curtain lifted by wind. Cool light with only a small warm patch near the table. Quiet, weary mood, as if waiting for the last words. Do not include Wang Du. Leave open standing space in front of the table and by the door for later character sprites. Chinese ink-wash with realistic painterly detail, aged xuan paper and wood grain, muted dark teal, grey-brown and faint warm lamplight, low saturation.
```

---

## 五、七张人物立绘

### 1. 陈思恭 · `chen-si-gong.png`

**参考图**：`visitor-shan.png`（年长书生的年龄感、衣袍与发髻）；`su-bin.png`（读书人的清瘦气质）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。陈思恭：六十余岁的年长书生，清瘦，灰白头发束成简单的髻，留短须，穿深青灰色旧长袍，布鞋，衣袖宽而不华；双手拢在袖中，或一手持一卷旧书，神态温和、慈祥，带一点书生的固执。中国水墨结合写实人物，旧宣纸肌理，低饱和；无红绳、无武器、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Chen Sigong: an elderly scholar in his sixties, thin, grey-white hair tied in a simple topknot, short beard, wearing a worn dark blue-grey robe and cloth shoes, wide plain sleeves; hands folded in sleeves or holding an old scroll, gentle and kind expression with a trace of scholar's stubbornness. Chinese ink-wash with realistic painterly detail, aged xuan paper, low saturation; no red ropes, no weapons, no background, no text.
```

### 2. 鹦鹉·陈思恭义女 · `yingwu-daughter.png`

**参考图**：`yingwu.png`（同一张脸、同一种画风）；`memory-fox-1-chen.png`（义女装束）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。鹦鹉·陈思恭义女：同一位年轻女子，面容清秀，深色头发梳成简单的低发髻，几缕碎发贴在脸侧；穿浅灰白色素衣，布腰带，布鞋，双手交叠在身前，神情安静、略带拘谨，像刚被收留不久。整体比后来的样子更年轻、更干净；中国水墨结合写实人物，低饱和；无红绳、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Yingwu as the adopted daughter of Chen Sigong: the same young woman as the reference, delicate face, dark hair in a simple low bun with a few loose strands; plain pale grey-white robe, cloth belt and cloth shoes, hands folded in front, quiet slightly reserved expression, as if newly taken in. Younger and cleaner than her later self. Chinese ink-wash with realistic painterly detail, low saturation; no red ropes, no background, no text.
```

### 3. 柴华 · `chai-hua.png`

**参考图**：`zhang-longju.png`（年轻男子的脸型、站姿与衣料）；`su-bin.png`（朴素书生的气质）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。柴华：二十多岁的青年男子，清瘦温和，头发束成简单发髻，穿灰褐或青灰色的旧襦衫，布带束腰，布鞋；双手自然垂在身侧，神情拘谨、安静，像普通读书人家长大的年轻人。中国水墨结合写实人物，低饱和；无红绳、无武器、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Chai Hua: a young man in his twenties, thin and gentle, hair in a simple topknot, wearing a worn grey-brown or blue-grey robe with a cloth belt and cloth shoes; arms relaxed at his sides, quiet somewhat reserved expression, like an ordinary scholar's son. Chinese ink-wash with realistic painterly detail, low saturation; no red ropes, no weapons, no background, no text.
```

### 4. 鹦鹉·柴华之妻 · `yingwu-wife.png`

**参考图**：`yingwu.png`（同一张脸）；`memory-fox-2-chai.png`（已婚妇人的暖灯场景与服饰）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。鹦鹉·柴华之妻：同一位年轻女子，已作妇人装束，深色头发挽成低髻，插一根素簪；穿浅灰衣裙，外罩一件低饱和的灰赭色半臂或薄披帛，衣缘有一点暗红；双手交叠在身前，神态安稳、温柔，眼里仍有一点旧梦似的疲惫。中国水墨结合写实人物，低饱和；无红绳、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Yingwu as Chai Hua's wife: the same young woman, now dressed as a married woman, dark hair in a low bun with a plain hairpin; pale grey dress with a muted grey-ochre half-sleeve or light shawl, a touch of dark red at the trim; hands folded in front, a calm gentle expression with a trace of dreamlike weariness. Chinese ink-wash with realistic painterly detail, low saturation; no red ropes, no background, no text.
```

### 5. 李无傲 · `li-wu-ao.png`

**参考图**：`cheng-xiong.png`（粗犷男子的体型、旧袍与风尘感）；$zhang-qi.png$（中年人的眉眼与束发）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。李无傲：四十岁上下的粗犷男子，肩背宽厚，风尘仆仆；深褐色旧袍外披一件墨灰斗篷，粗布束带，短须，头发束起，神情冷硬而警觉，眉眼间有多年奔走的疲色。不要画成妖魔，不画武器，不画血污。中国水墨结合写实人物，低饱和；无红绳、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Li Wu'ao: a rugged man around forty, broad-shouldered and travel-worn; dark brown robe under a slate-grey cloak, rough cloth belt, short beard, tied hair, cold alert expression with the weariness of years on the road. Not monstrous, no weapons, no blood. Chinese ink-wash with realistic painterly detail, low saturation; no red ropes, no background, no text.
```

### 6. 鹦鹉·随李无傲 · `yingwu-travel.png`

**参考图**：`yingwu.png`（同一张脸）；`memory-fox-3-li.png`（风尘旅途装束）。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。鹦鹉·随李无傲：同一位年轻女子，浅灰旧衣外罩一件深灰青色旧斗篷，裙摆与鞋面沾着薄尘；发髻略散，几缕发丝被风吹乱，腰间系着简单布带；双手抱着一只小包袱或轻轻拢着斗篷，神情疲惫、安静，却不再像义女时那样拘谨。中国水墨结合写实人物，低饱和；无伤、无红绳、无武器、无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Yingwu traveling with Li Wu'ao: the same young woman, worn pale robe under a dark grey-teal old cloak, skirt and shoes lightly dusty; hair slightly loose with strands blown by wind, simple cloth belt; holding a small bundle or gathering her cloak, expression weary, calm, no longer as reserved as in her adopted-daughter years. Chinese ink-wash with realistic painterly detail, low saturation; no wounds, no red ropes, no weapons, no background, no text.
```

### 7. 鹦鹉（程雄家） · `yingwu-cheng.png`

**参考图**：`yingwu.png`（相近的程雄家婢女装束与脸型）；`memory-fox-4-cheng.png`（冷雨门口的疲惫感）。本张是新画版本，正式游戏里替换 `/objects/yingwu.png` 使用。

**中文**

```text
古风志怪游戏人物立绘，透明背景，2:3 竖幅，全身，正面略侧，自然站姿。鹦鹉（程雄家）：同一位年轻女子，穿青灰或浅灰的素净婢女衣裙，腰间布带，低发髻，只用一根素钗；双手交叠在身前，肩背微微佝偻，神态安静、疲惫，却有一丝将要把话说完的决绝。背景不画镜子，不画王度，不画红绳。中国水墨结合写实人物，低饱和；无背景、无文字。
```

**English**

```text
Ancient Chinese supernatural game character sprite, transparent background, 2:3 vertical, full body, slight three-quarter stance. Yingwu at Cheng Xiong's house: the same young woman, wearing a clean plain blue-grey maid's robe with cloth belt, low bun and a single plain hairpin; hands folded in front, shoulders slightly tired, quiet weary expression with a trace of resolve, as if about to finish a long confession. No mirror, no Wang Du, no red ropes. Chinese ink-wash with realistic painterly detail, low saturation; no background, no text.
```

---

## 六、交付与接入

1. 五张背景请统一 16:9 横幅，人物立绘统一 2:3 竖幅透明底；原始文件放 `art-source/fox-red-thread/`。
2. 文件名建议严格按上文，方便接入：
   - `fox-bg-huashan.png`
   - `fox-bg-chen.png`
   - `fox-bg-chai.png`
   - `fox-bg-li.png`
   - `fox-bg-yingwu.png`
   - `chen-si-gong.png`
   - `yingwu-daughter.png`
   - `chai-hua.png`
   - `yingwu-wife.png`
   - `li-wu-ao.png`
   - `yingwu-travel.png`
   - `yingwu-cheng.png`
3. 如果生成工具不能出透明底，请用纯深灰底；不要用白底，白底抠图容易留白边。
4. 立绘不要画红绳，红线由程序动态绘制；红绳必须压在人、狐之上，并保持清晰的前后遮挡关系。
5. 五段场景的立绘站位建议：
   - 陈思恭义女：鹦鹉左，陈思恭右；
   - 柴华之妻：鹦鹉左，柴华右；
   - 李无傲所携之人：李无傲左，鹦鹉右；
   - 鹦鹉：鹦鹉左，程雄右（王度不出现）；
   - 华山松下老狸：仅老狸，位置在松下石台前。
