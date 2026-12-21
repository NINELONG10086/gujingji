# 古镜记：照妖录 · 第一回「嵩山石堂」 / 第二回「李府夜阁」 / 第三回「庐山别镜」

基于广播剧《古镜记》「游历见闻」段落制作的单场景点击探索 Demo，三回全部开放。  
技术栈：**Vite + 原生 JavaScript + CSS**，无 React / Vue / 后端 / 游戏引擎依赖。

玩家以王勣的调查视角入关：以肉眼查看场景、拨动古镜照见肉眼看不见的东西，集齐关键线索后，
在「推镜定论」中为来客或精怪定下真形。第一回「嵩山石堂」辨认山公与毛生；
第二回「李府夜阁」彻查三女入夜异状，灯灭后照出东墙壁孔中的三只精怪，并再推断三女与三影的对应；
第三回「庐山别镜」听苏宾说破古镜来历，最后一次拨镜，与镜中灵紫珍道别。

## 画面预览

| 卷首（可切换回目） | 第一回 · 场景调查 |
| --- | --- |
| ![卷首](docs/preview-menu.jpg) | ![场景调查](docs/preview-level.jpg) |
| **第一回 · 二更来客** | **第一回 · 镜中视角** |
| ![二更来客](docs/preview-arrival.jpg) | ![镜中视角](docs/preview-mirror.jpg) |
| **第一回 · 线索册** | **第一回 · 推镜定论** |
| ![线索册](docs/preview-cluebook.jpg) | ![推镜定论](docs/preview-deduce.jpg) |
| **第一回 · 卷末** | **归卷确认** |
| ![卷末](docs/preview-ending.jpg) | ![归卷确认](docs/preview-leave.jpg) |

### 第二回「李府夜阁」

| 李府夜阁 | 灯灭空语 |
| --- | --- |
| ![李府夜阁](docs/preview-lifu.jpg) | ![灯灭空语](docs/preview-lifu-dark.jpg) |
| **镜中三影** | **阁中三影定论** |
| ![镜中三影](docs/preview-lifu-mirror.jpg) | ![阁中三影定论](docs/preview-lifu-deduce.jpg) |
| **三女所对（再推一层）** | **夜阁天明** |
| ![三女所对](docs/preview-lifu-deduce-2.jpg) | ![夜阁天明](docs/preview-lifu-ending.jpg) |
| **调音纸页** |  |
| ![调音](docs/preview-volume.jpg) |  |

### 第三回「庐山别镜」

| 庐山草堂 | 草堂泛镜 |
| --- | --- |
| ![庐山草堂](docs/preview-lushan.jpg) | ![草堂泛镜](docs/preview-lushan-mirror.jpg) |
| **案上线索** | **最后一镜** |
| ![案上线索](docs/preview-lushan-cluebook.jpg) | ![最后一镜](docs/preview-lushan-deduce.jpg) |
| **镜去人归** |  |
| ![镜去人归](docs/preview-lushan-ending.jpg) |  |

## 启动

环境要求：Node.js ≥ 20.19（Vite 7 要求）。

```bash
cd gujing-game
npm install
npm run dev      # http://127.0.0.1:5173/
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建产物 http://127.0.0.1:4173/
```

### Windows 便携包（无需安装 Node）

```powershell
npm run package:win
```

脚本会重新执行 `vite build`，然后生成：

- `release/GujingGame-win64/`：可直接运行的文件夹
- `release/gujing-game-win64.zip`：用于发给别人的压缩包

便携包内包含构建后的 `app/`、一个本地静态服务器 `server.mjs`、随包的 `node.exe`、双击入口
`启动游戏.bat`、使用说明、第三方许可说明。对方解压后双击 `启动游戏.bat` 即可；不需要安装 Node、
npm 或联网，程序只监听本机 `127.0.0.1` 并在默认浏览器里打开。注意它面向 Windows 10/11 x64；
鸿蒙电脑不能运行其中的 `.bat` / Windows exe。

在线发布则只需把 `dist/` 上传到任意静态托管平台（Netlify / Cloudflare Pages / 云厂商静态网站等），
不需要运行 `npm run preview`。

## 已实现内容

### 共通系统

- **卷首 / 回目**：水墨志怪主菜单、古镜主视觉（悬停从常态切换为显性贴图）、玩法说明弹层；
  卷首可直接在第一回「嵩山石堂」、第二回「李府夜阁」与第三回「庐山别镜」之间切换，背景、题签与进入按钮同步变化。
- **场景调查**：悬停显示调查点名称，右上角「寻迹」可标出全部调查点；每处都有肉眼与古镜两套反馈。
- **古镜视角**：点击古镜 / 按 `M` 切换。背景降低饱和度并转为冷灰蓝、叠加镜光层与跟随光斑、
  显现未发现镜中线索的符印；按钮贴图在 `mirror1` 与 `mirror2` 之间切换。各回目按数据支持
  「常态 / 显形」成对人物、始终可见的立姿人物，以及只在镜中出现的精怪。
- **线索册**：纸页式抽屉，可按「全部 / 肉眼 / 镜中」筛选；未发现线索只显示「墨迹未显」，
  不泄露标题与描述；实时显示线索与关键线索的收集进度。
- **推镜定论**：集齐关键线索后解锁；选错只给提示、允许修改，不清空线索、不锁死流程；
  第一回为两人两形，单层落印；第二回为两段式——先定三影真形（落「照破」），再在第二页定三女所对（落「照应」），
  两段都正确才进入结局。第三回为单目标收窄版式（镜中灵 → 紫珍，落「终」印）。
- **卷末**：以显性古镜贴图为主视觉，按作品台词揭示真形；显示线索 / 拨镜 / 落印统计；
  支持「再探本回」重开与「返回卷首」。第三回按 `ending.mirror` 切换为「镜去匣空」的空镜主视觉，
  并用 `.ending--empty` 压低蓝紫镜光。
- **归卷确认**：关卡右上角「归卷」可随时暂别当前回目；确认后返回卷首，继续调查则保留当前进度。
- **音量调节**：卷首与关卡右上角「音量」按钮打开「调音」纸页，可分别拖动「背景音乐」与
  「交互音效」的 0–100% 滑杆；提供「全部静音 / 恢复声音」，静音时拖动滑杆会自动恢复声音。
  调节即时生效并写入 localStorage，刷新后保留。
- **键盘与焦点**：弹层打开时背景调查点与 HUD 自动 `inert`；单次调查反馈收起后焦点回到原热点，
  事件对白结束后焦点落到古镜；线索册与推镜定论关闭时焦点回到触发按钮。
- **字体**：标题、题字、按钮与章节名使用 Ma Shan Zheng（SIL OFL 1.1）手写毛笔字体，
  启动时与贴图一起预载；正文、线索卡描述与长对白仍用宋体栈，保证可读性。
- **背景音乐与音效**：卷首与关卡播放 `bgmusic.mp3` 循环背景音乐（首次用户手势后淡入，
  切换场景不中断）；点击、得线索、古镜开启 / 收回、错选、通关音效由 Web Audio API 程序合成。
  三回暂复用同一首 BGM。
- **适配**：16:9 舞台等比缩放，热点与 UI 使用百分比 / 容器查询单位；小屏竖屏显示横屏提示。
  支持 `Tab` / `Enter` / `Space`、`M`（拨镜）、`L`（线索册）、`Esc`（合卷 / 收镜 / 关闭弹层）与减弱动效偏好。

### 第一回 · 嵩山石堂

- 5 处环境调查点（左侧山门、长明灯、石壁浮雕、供桌与香炉、右隅器物架）。
- 收齐 C01、C03、C04 三条肉眼关键线索后自动进入「二更来客」对白；结束、山公与毛生现身并成为可调查点；
  进入古镜视角时双方切换为各自的显形墨影。
- 线索共 12 条：肉眼 7 条、镜中 5 条；关键线索 6 条（肉眼 3 + 镜中 3）。
- 定论：山公 → 白毛老猿；毛生 → 绿毛老龟。

### 第二回 · 李府夜阁

- 场景由三女（大姐、二姐、小妹）常驻；三女在肉眼与镜中均可调查，镜中会显出其淡影。
- 肉眼调查东窗（C01）、茶桌（C02）、东墙三孔（C03）；收齐后触发灯灭事件：
  灯烛无风自灭、三女对空说原台词，随后古镜按钮进入「请拨古镜」引导。
- 灯灭后场景转入暗场；东墙的宽调查点只在肉眼可见；进入古镜视角后，三处壁孔才显出三只精怪：
  高处的守宫、壁孔中的鼠狼、墙脚的硕鼠（C08/C09/C10，镜中专属调查点）。
- 线索共 12 条：肉眼 7 条（C01–C07）、镜中 5 条（C08–C12）；关键线索 9 条
  （肉眼 C01–C06 + 镜中 C08–C10）；C07、C11、C12 为旁证。
- 定论为两段式：第一层三处配对——东墙高处 → 守宫；东墙壁孔 → 鼠狼；东墙墙脚 → 硕鼠。
  第二层再推三女所对：大姐 → 守宫；二姐 → 鼠狼；小妹 → 硕鼠。
- 卷末结尾收到庐山处士苏宾的来信，为终章留钩子。

### 第三回 · 庐山别镜（终章）

- 场景为黄昏庐山草堂：苏宾立在茶案左侧，茶炉、竹简、两只茶盏与远山云海同框。
- 肉眼调查苏宾（C01）、案上卦简（C02）、茶炉（C03）；收齐 C01/C02 后触发「问镜」对白，
  苏宾说破古镜来历与镜中灵紫珍，随后目标转为拨镜。本回没有灯灭状态，苏宾始终是凡人。
- 拨动古镜后，镜中灵紫珍在茶案后方显形（C04）；苏宾的镜中动作只是安静照见，不变成怪物。
- 线索共 4 条：肉眼 3 条（C01–C03）、镜中 1 条（C04）；关键线索 3 条（C01/C02/C04），C03 为旁证。
- 定论为单目标「镜中灵 → 紫珍」；卷末以空镜贴图收束：紫珍别去，王勣北归，镜去匣空。

## 关键流程

### 第一回 · 嵩山石堂

1. 入堂后查看左侧山门（C01）、供桌与香炉（C03）、石壁浮雕（C04，可顺带查看长明灯 C02）。
2. 第三条肉眼关键线索到手后，二更对白自动接续；结束后山公、毛生在石堂左前方现身。
3. 拨动古镜，调查石壁浮雕（C08）、山公（C10）、毛生（C12）。其余镜中线索 C06 / C07 为旁证。
4. 线索册底部「推镜定论」解锁：
   - 山公 → **白毛老猿**
   - 毛生 → **绿毛老龟**

### 第二回 · 李府夜阁

1. 在灯灭前查看东窗（C01）、茶桌（C02）、东墙三孔（C03）；第三条肉眼关键线索收齐后灯灭。
2. 查看三女（C04–C06，关键线索）——她们的台词是第二层推理的依据；也可顺带查看梳妆台（C07）。
3. 拨动古镜：调查东墙高处（C08）、壁孔（C09）、墙脚（C10）的三只精怪；
   其中守宫尾尖灯灰、鼠狼爪尖茶渍、硕鼠墙脚木屑分别是第二层的对应证据。
4. 其余旁证：镜中三女（C12）、东窗镜中小爪印（C11）。
5. 线索册底部「推镜定论」解锁，分两层落印：
   - 第一层（落「照破」）：东墙高处 → **守宫**；东墙壁孔 → **鼠狼**；东墙墙脚 → **硕鼠**
   - 第二层（再推一层，落「照应」）：大姐 → **守宫**；二姐 → **鼠狼**；小妹 → **硕鼠**

### 第三回 · 庐山别镜

1. 查看苏宾（C01）与案上卦简（C02），触发「问镜」对白；茶炉（C03）可顺带查看。
2. 拨动古镜，调查茶案后方的镜中灵紫珍（C04）；镜中可再次查看苏宾，确认他仍是凡人。
3. 线索册底部「推镜定论」解锁：单目标「镜中灵」→ **紫珍**，落「终」印。
4. 卷末以空镜「镜去匣空」主视觉收束，紫珍道别，王勣北归。

## 目录结构

```text
gujing-game/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── art-source/
│   ├── level-2/                      # 第二关原始灰底贴图、完整抠图、裁切记录
│   └── level-3/                      # 第三关原始素材、完整抠图、裁切记录
├── docs/                             # README 预览截图、各关概念提案与 AI 提示词
├── scripts/                          # Windows 便携包生成脚本与启动器模板
│   ├── package-windows.mjs
│   ├── windows-server.mjs
│   ├── windows-launch.bat
│   ├── windows-readme.txt
│   └── windows-third-party-notices.txt
├── release/                          # 生成的便携包（已加入 .gitignore）
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── README.md                 # 素材对照、处理方式与预留说明
│       ├── backgrounds/
│       │   ├── songshan-hall.png     # 第一回场景
│       │   ├── lifu-attic.png        # 第二回场景
│       │   └── lushan-cottage.png    # 第三回场景
│       ├── objects/
│       │   ├── ancient-mirror.png        # 古镜常态
│       │   ├── ancient-mirror-awake.png  # 古镜显性
│       │   ├── visitor-shan.png          # 山公常态
│       │   ├── visitor-mao.png           # 毛生常态
│       │   ├── visitor-shan-awake.png    # 山公镜中显形
│       │   ├── visitor-mao-awake.png     # 毛生镜中显形
│       │   ├── li-daughter-1.png         # 第二回：大姐
│       │   ├── li-daughter-2.png         # 第二回：二姐
│       │   ├── li-daughter-3.png         # 第二回：小妹
│       │   ├── spirit-gecko.png          # 第二回：守宫
│       │   ├── spirit-weasel.png         # 第二回：鼠狼
│       │   ├── spirit-rat.png            # 第二回：硕鼠
│       │   ├── su-bin.png                # 第三回：苏宾
│       │   ├── spirit-zizhen.png         # 第三回：镜中灵紫珍
│       │   └── ancient-mirror-empty.png  # 第三回卷末：空镜
│       ├── effects/                  # 预留
│       └── audio/
│           └── bgmusic.mp3           # 循环背景音乐
└── src/
    ├── assets/
    │   └── fonts/
    │       ├── MaShanZheng-Regular.woff2
    │       └── OFL.txt                 # Ma Shan Zheng 字体授权（SIL OFL 1.1）
    ├── main.js                       # 启动、预载、卷首 / 回目切换与换场墨幕
    ├── style.css                     # 整体水墨风格与所有界面样式
    ├── scenes/
    │   ├── MenuScene.js              # 卷首菜单、回目切换与玩法说明弹层
    │   └── LevelScene.js             # 场景、热点、事件、暗场、视角与流程编排
    ├── systems/
    │   ├── MirrorSystem.js           # 肉眼 / 镜中视角、贴图切换、镜光跟随
    │   ├── ClueSystem.js             # 线索收集与订阅（不操作 DOM）
    │   ├── DialogueSystem.js         # 底部逐字反馈与对白队列
    │   └── AudioSystem.js            # 背景音乐 + Web Audio 合成音效
    ├── ui/
    │   ├── ClueBook.js               # 线索册抽屉
    │   ├── DeductionPanel.js         # 推镜定论纸页
    │   ├── LeaveDialog.js            # 归卷确认纸页
    │   ├── VolumeDialog.js           # 背景音乐 / 音效音量纸页
    │   └── EndingOverlay.js          # 卷末结局
    ├── data/
    │   └── levels/
    │       ├── index.js              # 已开放回目注册（卷首自动生成回目切换）
    │       ├── songshan.js           # 第一回数据
    │       ├── lifu.js               # 第二回数据
    │       └── lushan.js             # 第三回数据
    └── utils/
        ├── assets.js                 # public 素材路径 + Vite base
        └── html.js                   # 转义等小工具
```

## 修改 / 扩展指引

- **调调查点位置**：改对应回目数据中的 `hotspots[].rect`、`residents[].rect`、`spirits[].rect` 与
  `encounter.visitors[].rect`（均为相对 16:9 舞台的百分比 `x / y / w / h`）。
- **改文案与线索**：`hotspots[].normal|mirror`、`residents[].normal|mirror`、`spirits[].mirror` 的
  `text` / `clueId`，以及 `clues[]`；关键谜题所需线索在 `puzzle.required` 中维护。
- **调查点显示规则**：
  - 普通环境点默认肉眼 / 镜中皆可点；把 `modes` 设为 `['normal']` 则只在肉眼出现（第二回东墙三孔）。
  - `residents` 始终可见；`visitors` 与 `spirits` 要等事件结束才可出现；`spirits` 默认只在镜中出现。
  - 第二关的 `encounter.trigger`、`encounter.darken`、`spirits` 与镜中专属调查点就是按这个规则实现的。
- **换人物 / 精怪贴图**：在对应回目的 `residents`、`spirits` 或 `encounter.visitors` 中替换 `sprite` 路径，
  并同步调整同组 `rect`。第一回 visitor 的常态 / 显形图都在 2:3 画幅内，`awakeShiftY` 用于对齐脚底基线；
  第二回人物的 `rect` 按裁切后的透明图尺寸换算；`flipX: true` 可水平翻转人物贴图（第二回大姐即用此方式面向左侧烛火），
  不影响点击区域与标签。
- **加二层推理**：`puzzle.followUp` 可配置第二层的 `kicker / title / lead / targets / answer / wrong /
  successMessage / stamp / submitLabel / evidence / evidenceLabel`；第一层正确后由 `DeductionPanel` 自动翻页，
  无需改引擎。`puzzle.required` 是打开线索册定论的门槛，每层的 `evidence` 只决定该页展示的线索芯片。
- **单目标推理**：`puzzle.targets` 只放一个目标时，`DeductionPanel` 会自动收窄纸页并使用单列选项布局（第三回即此模式）。
- **卷末主视觉**：`ending.mirror` 可指定卷末使用的古镜贴图（缺省为 `images.mirrorAwake`）；`ending.mirrorEmpty: true`
  会压低蓝紫镜光，`ending.mirrorAlt` 与 `ending.fullCluesLabel` 可替换卷末图片替代文本和「古镜」统计值。
- **加新回目**：新增 `src/data/levels/*.js`，在 `src/data/levels/index.js` 中登记即可让卷首自动出现回目切换；
  其余系统（线索册、推镜定论、归卷、音量、结局）可直接复用。
- **Windows 便携包**：`npm run package:win` 会构建并复制 `dist/`、`scripts/windows-server.mjs`、
  `scripts/windows-launch.bat` 以及当前 `node` 运行时到 `release/GujingGame-win64/`，再压成 zip。
  修改打包目录名、bat 文案或服务器端口逻辑时，对应改 `scripts/package-windows.mjs` 与
  `scripts/windows-server.mjs` 即可。
- **改音频**：背景音乐路径与默认音量在 `src/systems/AudioSystem.js` 顶部的
  `MUSIC_ASSET` / `DEFAULT_MUSIC_VOLUME` / `DEFAULT_SFX_VOLUME` 中调整；玩家在「调音」中的
  选择优先级更高，并会持久化到 localStorage。
- **文档**：
  - 第一回素材提示词：[docs/asset-prompts.md](docs/asset-prompts.md)
  - 第二回概念与素材提示词：[docs/level-2-concept.md](docs/level-2-concept.md)、[docs/level-2-asset-prompts.md](docs/level-2-asset-prompts.md)
  - 终章概念与素材提示词：[docs/level-3-concept.md](docs/level-3-concept.md)、[docs/level-3-asset-prompts.md](docs/level-3-asset-prompts.md)

## 当前边界

- 三回「嵩山石堂」「李府夜阁」「庐山别镜」均已实现并可从卷首切换；第三回为终章。
- 多次调查进度只保存在当前场景内存中；单次会话内切换弹层、拨镜、重开不会丢，刷新页面或返回卷首即重置，不做云存档。
- 第二回的人物与精怪贴图由用户提供，已做去灰底、抠图与按内容裁切；原始文件保留在 `art-source/level-2/`。
- 三回暂复用同一首 BGM；后续可替换独立曲目。
- 第三回的背景、苏宾、紫珍与空镜由用户提供；苏宾、紫珍、空镜已去灰底、抠图裁切，原始文件保留在 `art-source/level-3/`。
- 第三回的苏宾最终立在茶案左侧、面向右侧茶案以避开桌面穿插；此为实际落位，与原概念中「茶案右侧或后方」的预留位置不同。
- 对白在广播剧原文基础上做了游戏化压缩，核心事实（山公化白毛猿、毛生化绿毛龟；三女异状与鼠狼、硕鼠、守宫有关）遵循原作。
- 第二回「三女—三影」的一一对应是本作补充的游戏化解读，原作只写三女对空说笑、东墙壁孔前伏着三妖；
  游戏内以灯灰 / 茶渍 / 木屑与三女台词（灯、茶、闹）的对应作为推理依据。
- 本 Demo 不包含角色行走、战斗、背包合成或自由地图。
