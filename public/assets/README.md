# 素材对照

| 项目内路径 | 来源 | 用途 |
| --- | --- | --- |
| `backgrounds/songshan-hall.png` | `picture/no1.png` | 第一回「嵩山石堂」场景底图 |
| `backgrounds/zhangqi-house.png` | 用户提供 | 第二回「张琦夜啼」场景底图（1344×756） |
| `backgrounds/lifu-attic.png` | 用户提供 | 第三回「李府夜阁」场景底图（1344×756） |
| `backgrounds/yingwu-house.png` | 用户提供 | 第四回「鹦鹉旧事」场景底图（1344×756） |
| `backgrounds/lushan-cottage.png` | 用户提供 | 第五回「庐山别镜」现实场景底图（1344×756） |
| `backgrounds/zizhen-dream.png` | 用户提供 | 第五回「紫珍旧梦」场景底图（1344×756） |
| `objects/ancient-mirror.png` | `picture/mirror1.png` | 古镜常态贴图（未开启） |
| `objects/ancient-mirror-awake.png` | `picture/mirror2.png` | 古镜显性贴图（照妖视角） |
| `objects/visitor-shan.png` | 用户提供 | 第一回：山公常态人物贴图 |
| `objects/visitor-mao.png` | 用户提供 | 第一回：毛生常态人物贴图 |
| `objects/visitor-shan-awake.png` | 用户提供 | 第一回：山公镜中显形墨影（白毛老猿） |
| `objects/visitor-mao-awake.png` | 用户提供 | 第一回：毛生镜中显形墨影（绿毛老龟） |
| `objects/zhang-qi.png` | 用户提供，已抠图裁切 | 第二回：张琦全身立姿贴图（394×1132） |
| `objects/zhang-daughter.png` | 用户提供，已抠图裁切 | 第二回：张女全身立姿贴图（345×1102） |
| `objects/spirit-rooster.png` | 用户提供，已抠图裁切 | 第二回：戴冠郎 / 镜中老雄鸡（716×851） |
| `objects/li-daughter-1.png` | 用户提供，已抠图裁切 | 第三回：大姐全身立姿贴图 |
| `objects/li-daughter-2.png` | 用户提供，已抠图裁切 | 第三回：二姐全身立姿贴图 |
| `objects/li-daughter-3.png` | 用户提供，已抠图裁切 | 第三回：小妹全身立姿贴图 |
| `objects/spirit-gecko.png` | 用户提供，已抠图裁切 | 第三回：镜中守宫（高处之影） |
| `objects/spirit-weasel.png` | 用户提供，已抠图裁切 | 第三回：镜中鼠狼（壁孔之影） |
| `objects/spirit-rat.png` | 用户提供，已抠图裁切 | 第三回：镜中硕鼠（墙脚之影） |
| `objects/cheng-xiong.png` | 用户提供，已抠图裁切 | 第四回：程雄全身立姿贴图（424×1143） |
| `objects/yingwu.png` | 用户提供，已抠图裁切 | 第四回：鹦鹉人形（334×1064） |
| `objects/spirit-fox.png` | 用户提供，已抠图裁切 | 第四回：千岁老狸真形（682×866） |
| `objects/su-bin.png` | 用户提供，已抠图裁切 | 第五回：苏宾全身立姿贴图（394×1110） |
| `objects/spirit-zizhen.png` | 用户提供，已抠图裁切 | 第五回：镜中灵紫珍（672×1089） |
| `objects/zhang-longju.png` | 用户提供，已抠图裁切 | 第五回旧梦：张龙驹（383×1144） |
| `objects/ancient-mirror-empty.png` | 用户提供，已抠图裁切 | 第五回卷末：镜去匣空的古镜（764×808） |
| `audio/songshan-hall.mp3` | 用户提供 | 第一回「嵩山石堂」与卷首背景音乐 |
| `audio/zhangqi-house.mp3` | 用户提供 | 第二回「张琦夜啼」背景音乐 |
| `audio/lifu-attic.mp3` | 用户提供 | 第三回「李府夜阁」背景音乐 |
| `audio/yingwu-house.mp3` | 用户提供 | 第四回「鹦鹉旧事」背景音乐 |
| `audio/lushan-cottage.mp3` | 用户提供 | 第五回「庐山别镜」背景音乐 |

字体文件放在 `src/assets/fonts/MaShanZheng-Regular.woff2`（Ma Shan Zheng，SIL OFL 1.1），
由 Vite 打包进产物，用于标题、题字、按钮与章节名。

## 说明与预留

- 第一关 4 张来客贴图均为 832×1248 透明 PNG，由 `src/scenes/LevelScene.js` 渲染，画面比例与站位在
  `src/data/levels/songshan.js` 的 `encounter.visitors[].rect` 中调整。
- 毛生显形图的内容比常态图偏上，`visitor-mao-awake.png` 在古镜视角中通过 `awakeShiftY` 下移，
  与常态毛生保持同一脚底基线；原始 PNG 未被改动。
- 第三回（原第二回）李府原始素材放在 `art-source/level-2/raw/`（中性灰底的未处理原图），完整抠图在
  `art-source/level-2/cutout/`；`public/assets/objects/` 里的是**去背景并按内容裁切后的透明 PNG**。
  `src/data/levels/lifu.js` 中人物 / 精怪的 `rect` 按裁切后的新尺寸换算；如果替换贴图，
  请同步调整对应 `rect`。
- `art-source/level-2/meta.json` 记录了每张图的原始尺寸、alpha 边界和裁切框，便于重新裁切。
- 第三回 `spirit-*.png` 的尺寸分别为 618×722、1005×520、961×644；它们被放在东墙三处暗孔上，
  只在古镜视角、灯灭事件后出现。
- 第五回旧版庐山素材放在 `art-source/level-3/raw/` 与 `cutout/`（背景、苏宾、紫珍和空镜）；
  `art-source/level-3/meta.json` 记录了旧素材的原始尺寸、alpha 边界和裁切框。
  这些素材在五回版中继续用于终章现实场景与卷末。
- 第二回张琦宅素材放在 `art-source/zhangqi/raw/` 与 `cutout/`；背景 `zhangqi-house.png` 为 1344×756；
  张琦、张女与镜中戴冠郎已有 `meta.json` 记录裁切。张女和白日/夜暗会按场景状态调色。
- 第四回鹦鹉旧事素材放在 `art-source/yingwu/raw/` 与 `cutout/`；背景 `yingwu-house.png` 为 1344×756；
  程雄、鹦鹉与镜中老狸已有 `meta.json` 记录裁切。鹦鹉人形只在肉眼模式显示，镜中由老狸真形替代。
- 第五回紫珍旧梦新增素材放在 `art-source/lushan-dream/raw/` 与 `cutout/`；背景 `zizhen-dream.png` 为
  1344×756；张龙驹为 383×1144。紫珍复用 `spirit-zizhen.png`，在旧梦里只在镜中显形。
- 终章现实部分：苏宾最终立在茶案左侧，面向右侧的茶案与紫珍；紫珍在旧梦醒来后于草堂显形，
  `lushan.js` 中主场景紫珍 `modes` 为肉眼 / 镜中均可查看，旧梦场景紫珍仍默认只在镜中出现。
- 苏宾、紫珍、空镜的 `rect` 按裁切后尺寸换算；旧终章原稿（原第三回）中苏宾的落位说明保留在
  `docs/level-3-concept.md`（历史归档），现行终章见 `docs/level-5-lushan-concept.md`。
- `objects/spirit-shadow.png`：通用妖影叠层预留位，当前仍由 CSS 镜光 / 墨烟特效补足，不依赖该文件。
- `effects/`：后续镜光、烟雾等叠图素材目录；当前古镜冷雾、符印与浮尘均由 CSS 绘制。
- 背景音乐按回目切换：卷首固定使用 `songshan-hall.mp3`（与第一回共用）；其余回目的曲目配置在
  `src/data/levels/*.js` 的 `music` 字段中。第五回现实与「紫珍旧梦」共用 `lushan-cottage.mp3`。
- 交互音效（点击、得线索、拨镜、错选、落印）继续由 `src/systems/AudioSystem.js` 以 Web Audio API 合成。
- 第五回卷末使用 `ancient-mirror-empty.png` 作为终章空镜主视觉；卷末的空镜调色由 `.ending--empty` 控制。
- 五回扩展的素材提示词与关卡设计见 `docs/five-chapter-asset-prompts.md`、`docs/five-chapter-plan.md` 及
  `docs/level-2-zhangqi-concept.md`、`docs/level-4-yingwu-concept.md`、`docs/level-5-lushan-concept.md`。
