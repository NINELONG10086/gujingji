/**
 * 第三回 · 李府夜阁
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》广播剧「游历见闻 · 丰城李府」段落。
 * 三女黄昏入阁、灭灯与看不见的人说笑；王勣请李敬慎刻断东窗四棂，
 * 夜探阁子，古镜照见东墙壁孔中的守宫、鼠狼、硕鼠。
 *
 * 本文件只存放数据：坐标均为相对 16:9 舞台的百分比。
 */
export const LIFU_LEVEL = {
  id: 'lifu',
  chapter: '第三回',
  chapterLatin: 'CHAPTER III',
  title: '李府夜阁',
  subtitle: '丰城县 · 黄昏至一更',
  place: '李府阁子',
  sealChar: '阁',
  menu: {
    startKicker: '夜探',
    startLabel: '提灯入阁',
    tag: '夜探关',
  },
  images: {
    background: 'assets/backgrounds/lifu-attic.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },
  music: 'assets/audio/lifu-attic.mp3',

  intro: {
    chapter: '第三回',
    title: '李府夜阁',
    date: '丰城县 · 黄昏至一更',
    lines: [
      '王勣行至丰城，旧友赵丹引他结识仓督李敬慎。李敬慎愁容满面：三个女儿一到黄昏便梳妆入阁，灭灯后与看不见的人说笑，日渐消瘦，近日竟要撞墙投井。',
      '王勣问：“阁子东面可有窗？”李敬慎答：“有，平日拿木闩闩着。”王勣请他把四根窗棂刻断，仍用木条照原样虚支，莫要声张，自己一更时亲来查看。',
    ],
    footnote: '据《古镜记》所载 · 王勣夜探李府阁子，照见三女所对之人',
    action: '推门入阁',
  },

  objectives: {
    explore: '细查阁子，寻出三女入夜异状的源头',
    event: '灯灭之后，且听三女空语',
    mirror: '拨动古镜，照见东墙壁孔中的三影',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '夜阁已明，三女无恙',
  },

  hint: {
    start: '点击阁中可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '阁中的调查点',

  leave: {
    title: '暂别夜阁？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '夜阁未明，阁中的低语也许还在等你。',
  },

  hotspots: [
    {
      id: 'window',
      name: '东窗',
      kind: 'environment',
      rect: { x: 41.8, y: 25.6, w: 16.4, h: 30.8 },
      normal: {
        speaker: '王勣',
        clueId: 'C01',
        text: '四根窗棂已被刻断，用木条从内侧虚支着；断口留着细密齿痕，窗纸也从里侧被顶破。窗外冷月照进来，在地板上铺开一片碎光。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C11',
        text: '镜光照上断棂与窗台：一串细碎的爪印沿木框排开，窗纸内侧还有几道抓挠的浅痕。有什么东西曾在这里攀爬停留。',
      },
    },
    {
      id: 'wallHoles',
      name: '东墙三孔',
      kind: 'environment',
      modes: ['normal'],
      rect: { x: 59.6, y: 23.0, w: 20.2, h: 53.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C03',
        text: '墙皮大片剥落，露出高处、中段、墙脚三个大小不一的暗孔；孔边沾着碎木屑与灰，冷气正从孔里丝丝渗出。',
      },
    },
    {
      id: 'teaTable',
      name: '茶桌',
      kind: 'environment',
      rect: { x: 41.2, y: 74.0, w: 25.4, h: 22.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C02',
        text: '桌上并排放着三只茶盏，茶汤尚温，桌边却空无一人；盏沿似有细小的爪印，仿佛方才还有谁在这里啜茶。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜中茶面平静如镜，三只茶盏旁空空荡荡，半点影子也无。只有其中一盏的茶汤，还在轻轻晃着。',
      },
    },
    {
      id: 'dresser',
      name: '梳妆台',
      kind: 'environment',
      rect: { x: 77.8, y: 44.0, w: 20.0, h: 22.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C07',
        text: '铜镜反扣在妆台上，胭脂盒未合，木梳与三支素银发簪散在一处。黄昏时，她们便是这样对镜梳妆，然后入了阁。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过反扣的铜镜，镜沿微微发亮。妆台上的胭脂与发簪都落了薄灰，唯有一只胭脂盒被反复摩挲得发亮。',
      },
    },
  ],

  residents: [
    {
      id: 'liEldest',
      name: '大姐',
      sprite: 'assets/objects/li-daughter-1.png',
      // 朝左反转，面向烛火；脚底压到梳妆台桌脚之前，避免人物与桌面/桌脚互相穿插
      flipX: true,
      rect: { x: 78.66, y: 60.5, w: 9.68, h: 32.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C04',
        text: '大姐朝空处伸着手，眼神空茫，像在问一个看不见的人：“郎君，你躲什么？灯怎么灭了？”她的指尖几乎碰到了什么，又像什么都没有。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C12',
        text: '镜光照过大姐：她的影子比常人淡了一分，仿佛有一缕精气正被什么悄悄牵走。她却仍在朝空处说话。',
      },
    },
    {
      id: 'liSecond',
      name: '二姐',
      sprite: 'assets/objects/li-daughter-2.png',
      rect: { x: 35.73, y: 60.0, w: 7.55, h: 31.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C05',
        text: '二姐守着空茶席，将手朝空处轻轻一让，声音飘忽：“别走呀……茶还没喝完呢……”凳上空空，茶汤却微微荡开。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C12',
        text: '镜光照过二姐：她的影子淡得像一层薄烟，几只空茶盏旁却隐约映出细小的黑影。她仍朝着空处让茶。',
      },
    },
    {
      id: 'liYoungest',
      name: '小妹',
      sprite: 'assets/objects/li-daughter-3.png',
      rect: { x: 14.37, y: 61.0, w: 6.25, h: 29.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C06',
        text: '小妹缩着肩，半阖着眼，声音里带着困倦的嗔意：“你们别闹了，我困了……”她面前的窗纸，被什么轻轻顶了一下。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C12',
        text: '镜光照过小妹：她的影子薄得几乎看不见，床头却多出一小道陌生的影子，像有什么正俯身听她说话。',
      },
    },
  ],

  spirits: [
    {
      id: 'highShadow',
      name: '高处的影子',
      sprite: 'assets/objects/spirit-gecko.png',
      rect: { x: 68.68, y: 22.0, w: 9.64, h: 20.02 },
      mirror: {
        speaker: '古镜',
        clueId: 'C08',
        text: '镜光照上东墙高处：一道灰白影子四足张开，紧贴墙皮，趾端像小钩，长尾微卷，尾尖还沾着一点灯灰。',
      },
    },
    {
      id: 'wallShadow',
      name: '壁孔中的影子',
      sprite: 'assets/objects/spirit-weasel.png',
      rect: { x: 56.0, y: 44.0, w: 19.0, h: 17.48 },
      mirror: {
        speaker: '古镜',
        clueId: 'C09',
        text: '镜光探入东墙壁孔：一条细长影子正从孔中探出头来，尖吻、圆耳、长颈，一双亮眼在暗处闪动，粗尾拖在身后。它一只前爪搭在孔沿，爪尖还沾着一点湿茶渍。',
      },
    },
    {
      id: 'lowShadow',
      name: '墙脚的影子',
      sprite: 'assets/objects/spirit-rat.png',
      rect: { x: 64.0, y: 65.0, w: 17.0, h: 20.25 },
      mirror: {
        speaker: '古镜',
        clueId: 'C10',
        text: '镜光落到墙脚：一团肥硕的影子伏在暗孔边，灰褐毛皮，门齿外露，长尾盘在身后，前爪还压着几片碎木屑；墙脚木缝里满是新啃出的齿痕，细木屑还在往下掉。',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '东窗新痕',
      category: 'normal',
      source: '东窗',
      essential: true,
      description:
        '四根窗棂已被刻断，用木条从内侧虚支；断口留着细密齿痕，窗纸也从里侧被顶破。',
    },
    {
      id: 'C02',
      title: '三盏温茶',
      category: 'normal',
      source: '茶桌',
      essential: true,
      description:
        '三只茶盏并排，茶汤尚温，桌边却空无一人；盏沿似有细小的爪印。',
    },
    {
      id: 'C03',
      title: '墙皮下的三孔',
      category: 'normal',
      source: '东墙三孔',
      essential: true,
      description:
        '东墙墙皮剥落，露出高处、中段、墙脚三个大小不一的暗孔；孔边沾着碎木屑，冷气丝丝渗出。',
    },
    {
      id: 'C04',
      title: '对空发问',
      category: 'normal',
      source: '大姐',
      essential: true,
      description:
        '大姐朝空处伸手，问一个看不见的人：“郎君，你躲什么？灯怎么灭了？”',
    },
    {
      id: 'C05',
      title: '留客的茶',
      category: 'normal',
      source: '二姐',
      essential: true,
      description:
        '二姐守着空茶席，朝空处让茶：“别走呀……茶还没喝完呢……”茶汤却微微荡开。',
    },
    {
      id: 'C06',
      title: '倦极的抱怨',
      category: 'normal',
      source: '小妹',
      essential: true,
      description:
        '小妹缩着肩，困倦地抱怨：“你们别闹了，我困了……”她面前的窗纸被什么轻轻顶了一下。',
    },
    {
      id: 'C07',
      title: '黄昏的新妆',
      category: 'normal',
      source: '梳妆台',
      essential: false,
      description:
        '铜镜反扣，胭脂未合，三支素银发簪散在木梳旁；她们黄昏入阁前，曾在这里对镜梳妆。',
    },
    {
      id: 'C08',
      title: '高处的四足影',
      category: 'mirror',
      source: '东墙高处',
      essential: true,
      description:
        '东墙高处贴着一道灰白影子：四足张开，趾端如钩，长尾微卷，尾尖还沾着灯灰。',
    },
    {
      id: 'C09',
      title: '壁中细长影',
      category: 'mirror',
      source: '东墙壁孔',
      essential: true,
      description:
        '壁孔中探出一条细长影子：尖吻、圆耳、长颈，亮眼在暗处闪动，粗尾拖在身后；前爪搭在孔沿，爪尖还沾着湿茶渍。',
    },
    {
      id: 'C10',
      title: '墙脚肥影',
      category: 'mirror',
      source: '东墙墙脚',
      essential: true,
      description:
        '墙脚暗孔边伏着一团肥硕影子：灰褐毛皮，门齿外露，长尾盘在身后，前爪压着碎木屑；墙脚木缝里满是新啃的齿痕。',
    },
    {
      id: 'C11',
      title: '窗上的小爪印',
      category: 'mirror',
      source: '东窗',
      essential: false,
      description:
        '断棂与窗台上留着一串细碎爪印，窗纸内侧还有几道浅浅的抓痕。',
    },
    {
      id: 'C12',
      title: '镜中淡影',
      category: 'mirror',
      source: '三女',
      essential: false,
      description:
        '镜中三女的影子都比常人淡了一分，仿佛精气正被什么悄悄牵走。',
    },
  ],

  /**
   * 事件：肉眼三处关键线索（东窗、茶桌、东墙）收齐后灯灭。
   * 三女仍在对空说话；镜中三影在东墙显形。
   */
  encounter: {
    trigger: ['C01', 'C02', 'C03'],
    toastSeal: '灯',
    toastLabel: '灯灭',
    toastTitle: '空阁三影',
    toastDetail: '东墙壁孔中三影显形',
    darken: true,
    nudgeAria: '灯烛已灭，请拨动古镜照见东墙壁孔中的三影',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '一更梆响。阁中灯烛忽然无风自灭，只剩东窗漏进的一线冷月。',
      },
      {
        speaker: '大姐',
        tone: 'guest',
        text: '郎君，你躲什么？灯怎么灭了？',
      },
      {
        speaker: '二姐',
        tone: 'guest',
        text: '别走呀……茶还没喝完呢……',
      },
      {
        speaker: '小妹',
        tone: 'guest',
        text: '你们别闹了，我困了……',
      },
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '王勣屏息不动，将手按在镜匣上。三女却仍朝空处伸手，像还在与看不见的人说话。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜匣微凉。灯已灭了，此时拨动古镜，或能照见东墙壁孔中的真形。',
      },
    ],
  },

  puzzle: {
    required: ['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C08', 'C09', 'C10'],
    kicker: '推镜定论',
    title: '阁中三影',
    lead: '镜光已照见东墙三处暗影。请先落印定下三影真形，再照三女所对。',
    initialFeedback: '请分别选定三影真形，再行落印。',
    evidence: ['C01', 'C02', 'C03', 'C08', 'C09', 'C10'],
    targets: [
      {
        id: 'high',
        name: '东墙高处',
        seal: '高',
        epithet: '贴壁不动 · 四足张开',
        options: [
          { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
          { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
          { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
          { id: 'xiao', label: '山魈', sub: '独足夜啼，出没山谷' },
        ],
      },
      {
        id: 'mid',
        name: '东墙壁孔',
        seal: '中',
        epithet: '破孔探首 · 细长一影',
        options: [
          { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
          { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
          { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
          { id: 'fox', label: '千岁老狸', sub: '幻化人形，藏迹市井' },
        ],
      },
      {
        id: 'low',
        name: '东墙墙脚',
        seal: '低',
        epithet: '伏地不动 · 肥硕一团',
        options: [
          { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
          { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
          { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
          { id: 'xiao', label: '山魈', sub: '独足夜啼，出没山谷' },
        ],
      },
    ],
    answer: { high: 'gecko', mid: 'weasel', low: 'rat' },
    wrong: [
      '镜中三影各有其形：高处那影四足贴壁，壁孔那影细长探首，墙脚那影肥硕伏地。莫只凭一时眼熟。',
      '再想想它们的来处：守宫贴壁，鼠狼细长，硕鼠肥硕。把影子与身形对一对。',
      '三处暗孔，从上到下，各有其主。翻一翻镜中线索，再落印不迟。',
    ],
    successMessage: '镜光凝定，三影毕现。',
    stamp: '照破',
    submitLabel: '落印定论',
    /**
     * 第二层推理（本作新增的游戏化解读，原作未明写一一对应）：
     * 三影定形后，再据三女各自的话与三影身边的痕迹，判断三女所对之影。
     * 三女台词（C04–C06）与三影痕迹（C08–C10）共同构成对应证据。
     */
    followUp: {
      kicker: '再推一层',
      title: '三女所对',
      lead: '三影已明，再照三女。镜中三女各被哪一影引动？请分别落印。',
      evidenceLabel: '对应线索',
      evidence: ['C04', 'C05', 'C06', 'C08', 'C09', 'C10'],
      initialFeedback: '请分别选定三女所对之影，再行落印。',
      targets: [
        {
          id: 'eldest',
          name: '大姐',
          seal: '长',
          epithet: '守灯空问',
          options: [
            { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
            { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
            { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
          ],
        },
        {
          id: 'second',
          name: '二姐',
          seal: '次',
          epithet: '留茶待客',
          options: [
            { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
            { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
            { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
          ],
        },
        {
          id: 'youngest',
          name: '小妹',
          seal: '幼',
          epithet: '倦听夜闹',
          options: [
            { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
            { id: 'gecko', label: '守宫', sub: '贴壁伏行，断尾求生' },
            { id: 'rat', label: '硕鼠', sub: '肥硕穴居，门齿如凿' },
          ],
        },
      ],
      answer: { eldest: 'gecko', second: 'weasel', youngest: 'rat' },
      wrong: [
        '三影各应一女：一个问灯，一个留茶，一个嫌闹。先把三句话与三样痕迹对起来。',
        '守宫尾尖有灯灰，鼠狼爪尖有茶渍，硕鼠木屑满墙脚——细看谁去过谁的席边。',
        '大姐守着烛灯，二姐让着茶盏，小妹被啃噬声吵得困倦。莫把三影配错了人。',
      ],
      successMessage: '灯、茶、闹各有应声，三女所对尽明。',
      stamp: '照应',
      submitLabel: '落印定应',
    },
  },

  ending: {
    kicker: '第三回 · 李府夜阁',
    title: '夜阁天明',
    lines: [
      '镜光暴起，三只精怪无处遁形，先后僵伏在东墙壁孔之前。',
      '三女恍如大梦初醒，怔怔望着满室清光，不知方才发生了什么。',
      '灯灰、茶渍、木屑，各对着一句空语：大姐所对是守宫，二姐所对是鼠狼，小妹所对是硕鼠。',
      '李敬慎推门而入，见三个女儿安然无恙，向王勣深深一揖。',
      '天将破晓，李敬慎却收到一封旧友来信，落款是庐山处士苏宾。',
    ],
    truth: [
      { name: '东墙高处', seal: '高', form: '守宫' },
      { name: '东墙壁孔', seal: '中', form: '鼠狼' },
      { name: '东墙墙脚', seal: '低', form: '硕鼠' },
    ],
    endSeal: '明',
    endMark: '第三关 · 已通',
    replayLabel: '再探阁子',
    exitLabel: '返回卷首',
  },
};

export default LIFU_LEVEL;
