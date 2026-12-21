# 素材对照

| 项目内路径 | 来源 | 用途 |
| --- | --- | --- |
| `backgrounds/songshan-hall.png` | `picture/no1.png` | 第一关「嵩山石堂」场景底图 |
| `backgrounds/lifu-attic.png` | 用户提供 | 第二关「李府夜阁」场景底图（1344×756） |
| `backgrounds/lushan-cottage.png` | 用户提供 | 第三关「庐山别镜」场景底图（1344×756） |
| `objects/ancient-mirror.png` | `picture/mirror1.png` | 古镜常态贴图（未开启） |
| `objects/ancient-mirror-awake.png` | `picture/mirror2.png` | 古镜显性贴图（照妖视角） |
| `objects/visitor-shan.png` | 用户提供 | 第一关：山公常态人物贴图 |
| `objects/visitor-mao.png` | 用户提供 | 第一关：毛生常态人物贴图 |
| `objects/visitor-shan-awake.png` | 用户提供 | 第一关：山公镜中显形墨影（白毛老猿） |
| `objects/visitor-mao-awake.png` | 用户提供 | 第一关：毛生镜中显形墨影（绿毛老龟） |
| `objects/li-daughter-1.png` | 用户提供，已抠图裁切 | 第二关：大姐全身立姿贴图 |
| `objects/li-daughter-2.png` | 用户提供，已抠图裁切 | 第二关：二姐全身立姿贴图 |
| `objects/li-daughter-3.png` | 用户提供，已抠图裁切 | 第二关：小妹全身立姿贴图 |
| `objects/spirit-gecko.png` | 用户提供，已抠图裁切 | 第二关：镜中守宫（高处之影） |
| `objects/spirit-weasel.png` | 用户提供，已抠图裁切 | 第二关：镜中鼠狼（壁孔之影） |
| `objects/spirit-rat.png` | 用户提供，已抠图裁切 | 第二关：镜中硕鼠（墙脚之影） |
| `objects/su-bin.png` | 用户提供，已抠图裁切 | 第三关：苏宾全身立姿贴图（394×1110） |
| `objects/spirit-zizhen.png` | 用户提供，已抠图裁切 | 第三关：镜中灵紫珍（672×1089） |
| `objects/ancient-mirror-empty.png` | 用户提供，已抠图裁切 | 第三关卷末：镜去匣空的古镜（764×808） |
| `audio/bgmusic.mp3` | 用户提供 | 卷首与关卡循环背景音乐（38.5 秒，淡入循环；三关暂时复用） |

字体文件放在 `src/assets/fonts/MaShanZheng-Regular.woff2`（Ma Shan Zheng，SIL OFL 1.1），
由 Vite 打包进产物，用于标题、题字、按钮与章节名。

## 说明与预留

- 第一关 4 张来客贴图均为 832×1248 透明 PNG，由 `src/scenes/LevelScene.js` 渲染，画面比例与站位在
  `src/data/levels/songshan.js` 的 `encounter.visitors[].rect` 中调整。
- 毛生显形图的内容比常态图偏上，`visitor-mao-awake.png` 在古镜视角中通过 `awakeShiftY` 下移，
  与常态毛生保持同一脚底基线；原始 PNG 未被改动。
- 第二关原始来客素材放在 `art-source/level-2/raw/`（中性灰底的未处理原图），完整抠图在
  `art-source/level-2/cutout/`；`public/assets/objects/` 里的是**去背景并按内容裁切后的透明 PNG**。
  `src/data/levels/lifu.js` 中第二关人物 / 精怪的 `rect` 按裁切后的新尺寸换算；如果替换贴图，
  请同步调整对应 `rect`。
- `art-source/level-2/meta.json` 记录了每张图的原始尺寸、alpha 边界和裁切框，便于重新裁切。
- 第二关 `spirit-*.png` 的尺寸分别为 618×722、1005×520、961×644；它们被放在东墙三处暗孔上，
  只在古镜视角、灯灭事件后出现。
- 第三关原始素材放在 `art-source/level-3/raw/`（背景与三张中性灰底原图），完整抠图在
  `art-source/level-3/cutout/`；`public/assets/objects/` 里的是去背景并按内容裁切后的透明 PNG。
  `art-source/level-3/meta.json` 记录了苏宾、紫珍和空镜的原始尺寸、alpha 边界和裁切框。
- 第三关背景 `lushan-cottage.png` 为 1344×756；苏宾、紫珍的 `rect` 按裁切后尺寸换算。
  苏宾最终站在茶案左侧，面向右侧的茶案与镜中灵；紫珍叠在茶案后方偏右，与苏宾相对。
- `objects/spirit-shadow.png`：通用妖影叠层预留位，当前仍由 CSS 镜光 / 墨烟特效补足，不依赖该文件。
- `effects/`：后续镜光、烟雾等叠图素材目录；当前古镜冷雾、符印与浮尘均由 CSS 绘制。
- 交互音效（点击、得线索、拨镜、错选、落印）继续由 `src/systems/AudioSystem.js` 以 Web Audio API 合成。
- 第三关卷末使用 `ancient-mirror-empty.png` 作为终章空镜主视觉；卷末的空镜调色由 `.ending--empty` 控制。
- 终章概念与提示词见 `docs/level-3-concept.md`、`docs/level-3-asset-prompts.md`。
