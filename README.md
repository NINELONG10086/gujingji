# 古镜记：照妖录 · 五回完整 Demo

基于广播剧《古镜记》「游历见闻」「鹦鹉旧事」「张龙驹梦镜」「庐山苏宾」等段落制作的水墨志怪点击探索 Demo，五回全部实装，按闯关进度逐回解锁。  
技术栈：**Vite + 原生 JavaScript + CSS**，无 React / Vue / 后端 / 游戏引擎依赖。

玩家以王勣的调查视角入关：以肉眼查看场景、拨动古镜照见肉眼看不见的东西，集齐关键线索后，在「推镜定论」中为来客或精怪定下真形。五回顺序为：

1. **第一回 · 嵩山石堂**：辨认山公与毛生。
2. **第二回 · 张琦夜啼**：宋汴借宿，查明张女夜哭与家中老雄鸡。
3. **第三回 · 李府夜阁**：丰城夜探，照出东墙壁孔中的三影，再推断三女与三影的对应。
4. **第四回 · 鹦鹉旧事**：古镜示现王度旧忆，照见长乐坡婢女鹦鹉的千岁老狸真形。
5. **第五回 · 庐山别镜（终章）**：苏宾问镜后入「紫珍旧梦」取证，回到草堂以两问与紫珍道别。

> 完整通关攻略（含剧透）：[docs/game-guide.md](docs/game-guide.md)

## 画面预览

| 卷首（首开只启第一回） | 第一回 · 场景调查 |
| --- | --- |
| ![卷首](docs/preview-menu.jpg) | ![场景调查](docs/preview-level.jpg) |
| **第一回 · 二更来客** | **第一回 · 镜中视角** |
| ![二更来客](docs/preview-arrival.jpg) | ![镜中视角](docs/preview-mirror.jpg) |
| **第一回 · 线索册** | **第一回 · 推镜定论** |
| ![线索册](docs/preview-cluebook.jpg) | ![推镜定论](docs/preview-deduce.jpg) |
| **第一回 · 卷末** | **归卷确认** |
| ![卷末](docs/preview-ending.jpg) | ![归卷确认](docs/preview-leave.jpg) |

### 第二回「张琦夜啼」

| 张琦宅 · 黄昏入夜 | 镜中戴冠郎 |
| --- | --- |
| ![张琦夜啼](docs/preview-zhangqi.jpg) | ![照见戴冠郎](docs/preview-zhangqi-mirror.jpg) |

### 第三回「李府夜阁」

| 李府夜阁 | 灯灭空语 |
| --- | --- |
| ![李府夜阁](docs/preview-lifu.jpg) | ![灯灭空语](docs/preview-lifu-dark.jpg) |
| **镜中三影** | **三女—三影两段式定论** |
| ![镜中三影](docs/preview-lifu-mirror.jpg) | ![两段式定论](docs/preview-lifu-deduce.jpg) |
| **三女所对（再推一层）** | **夜阁天明** |
| ![三女所对](docs/preview-lifu-deduce-2.jpg) | ![夜阁天明](docs/preview-lifu-ending.jpg) |

### 第四回「鹦鹉旧事」

| 旧忆 · 程雄宅 | 镜中千岁老狸 |
| --- | --- |
| ![鹦鹉旧事](docs/preview-yingwu.jpg) | ![镜中老狸](docs/preview-yingwu-mirror.jpg) |

### 第五回「庐山别镜」

| 庐山草堂 | 紫珍旧梦 |
| --- | --- |
| ![庐山草堂](docs/preview-lushan.jpg) | ![紫珍旧梦](docs/preview-lushan-dream.jpg) |
| **旧梦 · 镜中紫珍** | **梦醒后紫珍在草堂显形** |
| ![镜中紫珍](docs/preview-lushan-dream-mirror.jpg) | ![草堂显形](docs/preview-lushan-return.jpg) |
| **最后一镜 · 两问定论** | **镜去人归** |
| ![最后一镜](docs/preview-lushan-deduce.jpg) | ![镜去人归](docs/preview-lushan-ending.jpg) |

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
  卷首按进度列出「已解锁 / 未启」回目，未解锁回目标题仍可见但不可选中。第一次进入只有第一回
  「嵩山石堂」可以开始；已解锁回目可自由切换，背景、题签与进入按钮同步变化。
- **逐关解锁与下一关**：通关当前回后，按 `LEVELS` 顺序自动解锁下一回，进度写入 localStorage
  （`gujing-progress-v1`），刷新后保留；默认选中「第一回尚未通关」的回目。非终章卷末提供醒目的
  「下一关」按钮；终章没有下一关，只保留重玩与返回卷首。清空 localStorage 后恢复为只有第一回解锁。
- **场景调查**：悬停显示调查点名称，右上角「寻迹」可标出全部调查点；每处都有肉眼与古镜两套反馈。
- **古镜视角**：点击古镜 / 按 `M` 切换。背景降低饱和度并转为冷灰蓝、叠加镜光层与跟随光斑、
  显现未发现镜中线索的符印；按钮贴图在 `mirror1` 与 `mirror2` 之间切换。各回目按数据支持
  「常态 / 显形」成对人物、始终可见的立姿人物，以及只在镜中出现的精怪。
- **线索册**：纸页式抽屉，可按「全部 / 肉眼 / 镜中」筛选；未发现线索只显示「墨迹未显」，
  不泄露标题与描述；实时显示线索与关键线索的收集进度。
- **推镜定论**：集齐关键线索后解锁；选错只给提示、允许修改，不清空线索、不锁死流程。
  每个目标下的选项在进入关卡时随机打乱，正确答案没有固定位置。本作使用三套结构：
  - 第一、二、四回为单层多目标（分别为 2、2、2 个目标）；
  - 第三回为两段式——先定三影真形（落「照破」），再在第二页定三女所对（落「照应」）；
  - 终章为单层两目标（镜中灵是谁、她所求为何），关键线索来自现实与旧梦两段。
- **终章双场景**：第五回从庐山草堂入「紫珍旧梦」，旧梦使用独立背景、调查点与人物；线索册与
  已得线索跨场景保留，收齐旧梦关键线索后自动梦醒返回草堂。其余四回为单场景。
- **卷末**：以显性古镜贴图为主视觉，按作品台词揭示真形；显示线索 / 拨镜 / 落印统计；
  非终章支持「下一关」「再探本回」「返回卷首」，终章为「再探本回」「返回卷首」。终章按 `ending.mirror` 切换为「镜去匣空」的空镜主视觉，
  并用 `.ending--empty` 压低蓝紫镜光；终章卷末包含紫珍的「停镜顺天」与「镜去匣空」三项真形。
- **归卷确认**：关卡右上角「归卷」可随时暂别当前回目；确认后返回卷首，继续调查则保留当前进度。
- **音量调节**：卷首与关卡右上角「音量」按钮打开「调音」纸页，可分别拖动「背景音乐」与
  「交互音效」的 0–100% 滑杆；提供「全部静音 / 恢复声音」，静音时拖动滑杆会自动恢复声音。
  调节即时生效并写入 localStorage，刷新后保留。
- **键盘与焦点**：弹层打开时背景调查点与 HUD 自动 `inert`；单次调查反馈收起后焦点回到原热点，
  事件对白结束后焦点落到古镜；线索册与推镜定论关闭时焦点回到触发按钮。
- **字体**：标题、题字、按钮与章节名使用 Ma Shan Zheng（SIL OFL 1.1）手写毛笔字体，
  启动时与贴图一起预载；正文、线索卡描述与长对白仍用宋体栈，保证可读性。
- **背景音乐与音效**：卷首与五回使用各自对应的背景音乐，循环播放（首次用户手势后淡入，
  切换回目时换曲，切换终章现实/旧梦场景时不换曲）。卷首与第一回共用 `songshan-hall.mp3`；
  第二回至第五回依次使用 `zhangqi-house.mp3`、`lifu-attic.mp3`、`yingwu-house.mp3`、
  `lushan-cottage.mp3`。点击、得线索、古镜开启 / 收回、错选、通关音效由 Web Audio API 程序合成。
- **适配**：16:9 舞台等比缩放，热点与 UI 使用百分比 / 容器查询单位；小屏竖屏显示横屏提示。
  支持 `Tab` / `Enter` / `Space`、`M`（拨镜）、`L`（线索册）、`Esc`（合卷 / 收镜 / 关闭弹层）与减弱动效偏好。

### 第一回 · 嵩山石堂

- 5 处环境调查点（左侧山门、长明灯、石壁浮雕、供桌与香炉、右隅器物架）。
- 收齐 C01、C03、C04 三条肉眼关键线索后自动进入「二更来客」对白；结束、山公与毛生现身并成为可调查点；
  进入古镜视角时双方切换为各自的显形墨影。
- 线索共 12 条：肉眼 7 条、镜中 5 条；关键线索 6 条（肉眼 3 + 镜中 3）。
- 定论：山公 → 白毛老猿；毛生 → 绿毛老龟。

### 第二回 · 张琦夜啼

- 场景为宋汴张琦宅；张琦与张女常驻，院角空鸡舍与药碗可调查。
- 肉眼调查张琦（C01）、张女（C02）、院角空鸡舍（C03）；收齐 C01/C02 后入夜，触发「戴冠夜啼」事件。
- 入夜后背景转暗，拨镜照向女儿床下，老雄鸡「戴冠郎」显形（C04）；它只在镜中可见。
- 线索共 4 条：肉眼 3 条（C01–C03）、镜中 1 条（C04）；4 条均为关键线索。
- 定论为两目标：戴冠郎真形 → **老雄鸡**；藏身之处 → **女儿床下**。
- 卷末：老鸡死，张女安睡；王勣继续往丰城。

### 第三回 · 李府夜阁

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

### 第四回 · 鹦鹉旧事

- 场景为长乐坡程雄宅的旧忆；程雄与鹦鹉的人形常驻，酒案与行囊可调查。
- 肉眼调查程雄（C02）、鹦鹉（C01）与酒案（C03）；收齐 C01/C02 后触发「旧镜逼问」事件。
- 旧忆中，鹦鹉只在肉眼模式下保持人形；进入古镜视角后，人形隐去，显出灰白老狸真形（C04）。
- 线索共 4 条：肉眼 3 条（C01–C03）、镜中 1 条（C04）；关键线索 3 条（C01/C02/C04），C03 为旁证。
- 定论为两目标：镜中真形 → **千岁老狸**；她所求 → **缄镜尽醉，以人形而终**。
- 卷末保留原文醉歌「宝镜宝镜，哀哉予命……」；旧忆收束后，王勣继续望见庐山。

### 第五回 · 庐山别镜（终章）

- **现世 · 庐山草堂**：苏宾立在茶案左侧；茶炉、案上旧札与苏宾可调查。苏宾只点出神物不居人间与镜中旧灵，
  不直接说出名字。收齐 C01/C02 后触发「问镜」事件，入镜进入旧梦。
- **旧梦 · 紫珍旧梦**（独立可玩场景）：大业九年蒲陕张龙驹家夜疫。病榻/药炉（C05）、案上镜匣、
  张龙驹（C04）与镜中紫珍（C06）各异；镜中紫珍需拨镜才可见。
- 旧梦收齐 C04/C05/C06 后自动梦醒；镜面恢复，紫珍在草堂显形，王勣回到现世进行终局定论。
- 线索共 6 条：肉眼 5 条（C01–C05）、镜中 1 条（C06）；关键线索 5 条（C01/C02/C04/C05/C06），C03 为旁证。
- 定论为两目标：镜中灵 → **紫珍**；她所求 → **停镜顺天，前来一别**。
- 卷末以空镜收束：紫珍念出原文她自己的托梦告别，王勣北归，镜去匣空。

## 关键流程

### 第一回 · 嵩山石堂

1. 入堂后查看左侧山门（C01）、供桌与香炉（C03）、石壁浮雕（C04，可顺带查看长明灯 C02）。
2. 第三条肉眼关键线索到手后，二更对白自动接续；结束后山公、毛生在石堂左前方现身。
3. 拨动古镜，调查石壁浮雕（C08）、山公（C10）、毛生（C12）。其余镜中线索 C06 / C07 为旁证。
4. 线索册底部「推镜定论」解锁：
   - 山公 → **白毛老猿**
   - 毛生 → **绿毛老龟**

### 第二回 · 张琦夜啼

1. 查看院角鸡舍（C03）、张琦（C01）、张女（C02）；药碗与灯可顺带查看。收齐 C01/C02 后入夜。
2. 入夜后拨动古镜，调查女儿床下的戴冠郎（C04）；张家老雄鸡的真形在镜中出现。
3. 线索册底部「推镜定论」解锁：
   - 戴冠郎 → **老雄鸡**
   - 藏身之处 → **女儿床下**

### 第三回 · 李府夜阁

1. 在灯灭前查看东窗（C01）、茶桌（C02）、东墙三孔（C03）；第三条肉眼关键线索收齐后灯灭。
2. 查看三女（C04–C06，关键线索）——她们的台词是第二层推理的依据；也可顺带查看梳妆台（C07）。
3. 拨动古镜：调查东墙高处（C08）、壁孔（C09）、墙脚（C10）的三只精怪；
   其中守宫尾尖灯灰、鼠狼爪尖茶渍、硕鼠墙脚木屑分别是第二层的对应证据。
4. 其余旁证：镜中三女（C12）、东窗镜中小爪印（C11）。
5. 线索册底部「推镜定论」解锁，分两层落印：
   - 第一层（落「照破」）：东墙高处 → **守宫**；东墙壁孔 → **鼠狼**；东墙墙脚 → **硕鼠**
   - 第二层（再推一层，落「照应」）：大姐 → **守宫**；二姐 → **鼠狼**；小妹 → **硕鼠**

### 第四回 · 鹦鹉旧事

1. 查看酒案与行囊（C03，旁证）、程雄（C02）、鹦鹉（C01）；收齐 C01/C02 后触发旧镜逼问。
2. 拨动古镜，原本站立的人形隐去，镜中出现灰白老狸（C04）。
3. 线索册底部「推镜定论」解锁：
   - 镜中真形 → **千岁老狸**
   - 她所求 → **缄镜尽醉，以人形而终**

### 第五回 · 庐山别镜

1. 查看苏宾（C01）与案上旧札（C02），触发问镜；茶炉（C03）可顺带查看。
2. 入镜进入「紫珍旧梦」：查看病榻与药炉（C05）、张龙驹（C04），再拨镜查看镜中紫珍（C06）。
3. 收齐 C04/C05/C06 后自动梦醒回到草堂；紫珍在草堂显形，可肉眼或拨镜查看。
4. 线索册底部「推镜定论」解锁，两问落印：
   - 镜中灵 → **紫珍**
   - 她所求 → **停镜顺天，前来一别**
5. 卷末以空镜收束：紫珍念出「我蒙卿兄厚礼，今当舍人间远去，欲得一别，卿请早归长安也」，
   王勣北归；大业十三年七月十五夜，镜去匣空。

## 目录结构

```text
gujing-game/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── art-source/
│   ├── level-2/                      # 第三回（原第二回）李府素材：原始灰底、抠图、裁切记录
│   ├── level-3/                      # 第五回旧版庐山素材：原始素材、抠图、裁切记录
│   ├── zhangqi/                      # 第二回张琦宅素材：原始素材、抠图、裁切记录
│   ├── yingwu/                       # 第四回鹦鹉旧事素材：原始素材、抠图、裁切记录
│   └── lushan-dream/                 # 第五回紫珍旧梦素材：原始素材、抠图、裁切记录
├── docs/                             # README 预览截图、各关概念提案、素材提示词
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
│       │   ├── songshan-hall.png     # 第一回
│       │   ├── zhangqi-house.png     # 第二回
│       │   ├── lifu-attic.png        # 第三回
│       │   ├── yingwu-house.png      # 第四回
│       │   ├── lushan-cottage.png    # 第五回现实
│       │   └── zizhen-dream.png      # 第五回旧梦
│       ├── objects/
│       │   ├── ancient-mirror.png        # 古镜常态
│       │   ├── ancient-mirror-awake.png  # 古镜显性
│       │   ├── visitor-shan.png          # 第一回：山公常态
│       │   ├── visitor-mao.png           # 第一回：毛生常态
│       │   ├── visitor-shan-awake.png    # 第一回：山公镜中显形
│       │   ├── visitor-mao-awake.png     # 第一回：毛生镜中显形
│       │   ├── zhang-qi.png              # 第二回：张琦
│       │   ├── zhang-daughter.png        # 第二回：张女
│       │   ├── spirit-rooster.png        # 第二回：戴冠郎（老雄鸡）
│       │   ├── li-daughter-1.png         # 第三回：大姐
│       │   ├── li-daughter-2.png         # 第三回：二姐
│       │   ├── li-daughter-3.png         # 第三回：小妹
│       │   ├── spirit-gecko.png          # 第三回：守宫
│       │   ├── spirit-weasel.png         # 第三回：鼠狼
│       │   ├── spirit-rat.png            # 第三回：硕鼠
│       │   ├── cheng-xiong.png           # 第四回：程雄
│       │   ├── yingwu.png                # 第四回：鹦鹉人形
│       │   ├── spirit-fox.png            # 第四回：千岁老狸
│       │   ├── su-bin.png                # 第五回：苏宾
│       │   ├── spirit-zizhen.png         # 第五回：镜中灵紫珍
│       │   ├── zhang-longju.png          # 第五回旧梦：张龙驹
│       │   └── ancient-mirror-empty.png  # 第五回卷末：空镜
│       ├── effects/                  # 预留
│       └── audio/
│           ├── songshan-hall.mp3     # 第一回 + 卷首
│           ├── zhangqi-house.mp3     # 第二回
│           ├── lifu-attic.mp3        # 第三回
│           ├── yingwu-house.mp3      # 第四回
│           └── lushan-cottage.mp3    # 第五回
└── src/
    ├── assets/
    │   └── fonts/
    │       ├── MaShanZheng-Regular.woff2
    │       └── OFL.txt                 # Ma Shan Zheng 字体授权（SIL OFL 1.1）
    ├── main.js                       # 启动、预载、卷首 / 回目切换与换场墨幕
    ├── style.css                     # 整体水墨风格与所有界面样式
    ├── scenes/
    │   ├── MenuScene.js              # 卷首菜单、回目切换与玩法说明弹层
    │   └── LevelScene.js             # 场景、热点、事件、暗场、视角、场景切换与流程编排
    ├── systems/
    │   ├── MirrorSystem.js           # 肉眼 / 镜中视角、贴图切换、镜光跟随
    │   ├── ClueSystem.js             # 线索收集与订阅（不操作 DOM）
    │   ├── ProgressSystem.js         # 逐回解锁与已通关进度（localStorage）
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
    │       ├── zhangqi.js            # 第二回数据
    │       ├── lifu.js               # 第三回数据
    │       ├── yingwu.js             # 第四回数据
    │       └── lushan.js             # 第五回数据（含 scenes.dream 旧梦）
    └── utils/
        ├── assets.js                 # public 素材路径 + Vite base
        └── html.js                   # 转义等小工具
```

## 修改 / 扩展指引

- **调调查点位置**：改对应回目数据中的 `hotspots[].rect`、`residents[].rect`、`spirits[].rect` 与
  `encounter.visitors[].rect`（均为相对 16:9 舞台的百分比 `x / y / w / h`）。终章旧梦场景的点位在
  `lushan.js` 的 `scenes.dream` 内。
- **改文案与线索**：`hotspots[].normal|mirror`、`residents[].normal|mirror`、`spirits[].mirror` 的
  `text` / `clueId`，以及 `clues[]`；关键谜题所需线索在 `puzzle.required` 中维护。
- **调查点显示规则**：
  - 普通环境点默认肉眼 / 镜中皆可点；把 `modes` 设为 `['normal']` 则只在肉眼出现（第三回东墙三孔、
    第四回鹦鹉人形）。
  - `residents` 默认两视角可见；`visitors` 与 `spirits` 要等事件结束才可出现；`spirits` 默认只在镜中出现。
    `modes` 可用于覆盖；终章紫珍在主场景设为 `['normal', 'mirror']`，旧梦里仍只在镜中出现。
  - 第三回的 `encounter.trigger`、`encounter.darken`、`spirits` 与镜中专属调查点就是按这个规则实现的。
- **换人物 / 精怪贴图**：在对应回目的 `residents`、`spirits` 或 `encounter.visitors` 中替换 `sprite` 路径，
  并同步调整同组 `rect`。第一回 visitor 的常态 / 显形图都在 2:3 画幅内，`awakeShiftY` 用于对齐脚底基线；
  后续回目的 `rect` 按裁切后的透明图尺寸换算；`flipX: true` 可水平翻转人物贴图，
  不影响点击区域与标签。
- **加二层推理**：`puzzle.followUp` 可配置第二层的 `kicker / title / lead / targets / answer / wrong /
  successMessage / stamp / submitLabel / evidence / evidenceLabel`；第一层正确后由 `DeductionPanel` 自动翻页，
  无需改引擎。第三回即此模式。`puzzle.required` 是打开线索册定论的门槛，每层的 `evidence` 只决定该页展示的线索芯片。
- **单目标推理**：`puzzle.targets` 只放一个目标时，`DeductionPanel` 会自动收窄纸页并使用单列选项布局；
  当前五回中的终章使用两目标；该单目标能力仍保留，供后续新关使用。
- **选项打乱**：`DeductionPanel` 在每次创建关卡时按目标用 Fisher–Yates 随机排列 `options`，答案仍按
  `data-option` id 判定；正确答案没有固定位置。若要关闭打乱，去掉 `DeductionPanel` 中对
  `shuffleStage` 的映射即可。
- **逐关解锁 / 下一关**：`ProgressSystem` 根据 `LEVELS` 顺序和已通关集合推导解锁状态；通关后
  `LevelScene` 调用 `onComplete`，`main.js` 写入进度并把下一回传给卷末。卷末的下一关按钮由
  创建关卡时传入的 `nextLevel` 决定；终章 `nextLevel` 为 `null`，按钮不出现。如需重置演示进度，可清空
  localStorage 的 `gujing-progress-v1`。
- **卷末主视觉**：`ending.mirror` 可指定卷末使用的古镜贴图（缺省为 `images.mirrorAwake`）；`ending.mirrorEmpty: true`
  会压低蓝紫镜光，`ending.mirrorAlt` 与 `ending.fullCluesLabel` 可替换卷末图片替代文本和「古镜」统计值。
- **加新回目**：新增 `src/data/levels/*.js`，在 `src/data/levels/index.js` 中登记即可让卷首自动出现回目切换；
  其余系统（线索册、推镜定论、归卷、音量、结局）可直接复用。
- **终章多场景（`scenes`）**：
  - 主场景沿用顶层 `hotspots / residents / spirits / encounter.visitors`；
  - 额外场景写在 `level.scenes.<id>`，每场可带 `background / hotspots / residents / spirits / visitors /
    subtitle / place / objectives / enterToast`；
  - `encounter.nextScene`：事件对白结束后切入指定场景（第五回为 `dream`）；
  - 旧梦场景用 `returnScene / returnTrigger / returnLines` 收齐指定线索后自动梦醒；
  - 切换场景只重建调查点与背景，不清空 `ClueSystem`；终章的主场景紫珍会在梦醒后重新出现。
- **Windows 便携包**：`npm run package:win` 会构建并复制 `dist/`、`scripts/windows-server.mjs`、
  `scripts/windows-launch.bat` 以及当前 `node` 运行时到 `release/GujingGame-win64/`，再压成 zip。
  修改打包目录名、bat 文案或服务器端口逻辑时，对应改 `scripts/package-windows.mjs` 与
  `scripts/windows-server.mjs` 即可。
- **改音频**：每回背景音乐在对应 `src/data/levels/*.js` 的 `music` 字段配置（必须是 `assets/audio/` 下路径）；
  卷首固定使用 `LEVELS[0].music`，与第一回共用。`AudioSystem.setMusicAsset()` 会在关卡/卷首切换时换曲；
  默认音量与音效音量在 `src/systems/AudioSystem.js` 顶部的 `DEFAULT_MUSIC_VOLUME` / `DEFAULT_SFX_VOLUME`
  中调整；玩家在「调音」中的选择优先级更高，并会持久化到 localStorage。
- **文档**：
  - 完整游戏攻略（含剧透）：[docs/game-guide.md](docs/game-guide.md)
  - 第一回素材提示词：[docs/asset-prompts.md](docs/asset-prompts.md)
  - 第二回张琦夜啼概念与素材提示词：[docs/level-2-zhangqi-concept.md](docs/level-2-zhangqi-concept.md)、[docs/five-chapter-asset-prompts.md](docs/five-chapter-asset-prompts.md)
  - 版本改动说明（v0.6 逐关解锁、下一关、选项打乱、卷首体验）：见 [docs/five-chapter-plan.md](docs/five-chapter-plan.md) 第 6 节
  - 第三回李府概念与素材提示词（原第二回）：[docs/level-2-concept.md](docs/level-2-concept.md)、[docs/level-2-asset-prompts.md](docs/level-2-asset-prompts.md)
  - 第四回鹦鹉旧事概念与素材提示词：[docs/level-4-yingwu-concept.md](docs/level-4-yingwu-concept.md)、[docs/five-chapter-asset-prompts.md](docs/five-chapter-asset-prompts.md)
  - 第五回庐山别镜概念与终章旧梦提示词：[docs/level-5-lushan-concept.md](docs/level-5-lushan-concept.md)、[docs/five-chapter-asset-prompts.md](docs/five-chapter-asset-prompts.md)
  - 五回扩展总览与完成记录：[docs/five-chapter-plan.md](docs/five-chapter-plan.md)
  - 第四回 / 第五回 AI 背景音乐提示词：[docs/music-prompts-level4-5.md](docs/music-prompts-level4-5.md)
  - 历史归档：三回时期终章旧稿 [docs/level-3-concept.md](docs/level-3-concept.md)、旧提示词 [docs/level-3-asset-prompts.md](docs/level-3-asset-prompts.md)

## 当前边界

- 五回「嵩山石堂」「张琦夜啼」「李府夜阁」「鹦鹉旧事」「庐山别镜」均已实现并可从卷首切换；
  第五回为终章，含独立可玩的「紫珍旧梦」场景。当前 Demo 版本 v0.6。
- 第一回默认解锁；通关当前回后按顺序解锁下一回，进度以 localStorage 的 `gujing-progress-v1`
  持久化，刷新页面不会丢失。重置进度可清空该键。
- 调查进度只保存在当前关卡内存中；单次会话内切换弹层、拨镜、场景切换、重开不会丢，
  刷新页面或返回卷首即重置，不做云存档。
- 卷首与第一回共用 `songshan-hall.mp3`；第二回至第五回分别使用对应回目的 BGM，切换回目时换曲。
- 第二回张琦宅、第四回程雄宅、第五回紫珍旧梦的背景与人物素材由用户提供；已做去灰底、抠图与按内容裁切，
  原始文件保留在 `art-source/zhangqi/`、`art-source/yingwu/`、`art-source/lushan-dream/`。
- 第三回李府与第五回旧庐山（苏宾、紫珍、空镜）的原始文件仍保留在 `art-source/level-2/`、`art-source/level-3/`。
- 文本校正：原文「宝镜宝镜，哀哉予命……」是长乐坡鹦鹉的醉歌，现归第四回鹦鹉旧事；
  第五回紫珍使用她自己的托梦告别语「我蒙卿兄厚礼，今当舍人间远去，欲得一别，卿请早归长安也」。
- 对白在广播剧原文与《古镜记》全文基础上做了游戏化压缩；核心事实遵循原作：
  山公化白毛猿、毛生化绿毛龟；张女夜哭与床下老雄鸡；三女异状与鼠狼、硕鼠、守宫有关；
  鹦鹉自陈千岁老狸、求收镜尽醉而终；紫珍入张龙驹梦、不愿反天救物，终章别去。
- 第三回「三女—三影」的一一对应、第二回「戴冠郎藏身女儿床下」的定论目标，是本作补充的游戏化解读；
  原作只写三女对空说笑、东墙壁孔前伏着三妖，以及病者床下有大雄鸡死。
- 第五回旧梦中的张龙驹持镜、紫珍托梦、疫情场景，依据原文「张龙驹梦镜精」段；终章旧梦调查点为游戏化展开。
- 本 Demo 不包含角色行走、战斗、背包合成或自由地图。
