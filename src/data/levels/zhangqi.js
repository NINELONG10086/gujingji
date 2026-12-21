/**
 * 第二回 · 张琦夜啼
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》「宋汴张琦家女病」条。
 * 张女白日如常、入夜哀痛；王勣借宿张宅，夜开古镜，
 * 照见床下一只养了七八年的老雄鸡。张女唤它“戴冠郎”。
 *
 * 本文件只存放数据：坐标均为相对 16:9 舞台的百分比。
 */
export const ZHANGQI_LEVEL = {
  id: 'zhangqi',
  chapter: '第二回',
  chapterLatin: 'CHAPTER II',
  title: '张琦夜啼',
  subtitle: '宋汴 · 黄昏至入夜',
  place: '张琦宅',
  sealChar: '啼',
  menu: {
    startKicker: '夜宿',
    startLabel: '入张宅借宿',
    tag: '夜啼关',
  },
  images: {
    background: 'assets/backgrounds/zhangqi-house.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },
  music: 'assets/audio/zhangqi-house.mp3',

  intro: {
    chapter: '第二回',
    title: '张琦夜啼',
    date: '宋汴 · 黄昏至入夜',
    lines: [
      '王勣离开嵩山，行至宋汴，天色向晚，借宿在张琦宅中。',
      '张琦的女儿病了一年：白日如常，入夜便哀痛不止。张琦说，夜里那哭声不像呻吟，倒像在唤一个人的名字。',
    ],
    footnote: '据《古镜记》所载 · 宋汴张琦家女病，镜照戴冠郎，床下老鸡死',
    action: '推门入张宅',
  },

  objectives: {
    explore: '细查张宅，寻出张女夜哭的源头',
    event: '夜色渐深，且听张女梦中之声',
    mirror: '拨动古镜，照见女儿床下的戴冠郎',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '夜尽天明，张女终于安睡',
  },

  hint: {
    start: '点击张宅中的可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '张宅中的调查点',

  leave: {
    title: '暂别张宅？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '夜哭未止，床下的东西也许还在等你。',
  },

  hotspots: [
    {
      id: 'chickenCoop',
      name: '院角鸡舍',
      kind: 'environment',
      rect: { x: 78.0, y: 43.5, w: 14.5, h: 21.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C03',
        text: '鸡舍空着，草窝里落着几根灰褐色旧羽，食槽里的谷粒早冷了。张琦说，家里那只养了七八年的老雄鸡，已好几日不见。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照进空鸡舍，旧羽在冷光里微微发亮；食槽边有一点早已干去的爪印，像是那只老鸡最后留下的痕迹。',
      },
    },
    {
      id: 'medicineTable',
      name: '药碗与灯',
      kind: 'environment',
      rect: { x: 8.0, y: 72.5, w: 17.0, h: 17.5 },
      normal: {
        speaker: '王勣',
        text: '矮几上摆着药碗、捣药杵和半盏凉茶。油灯只剩豆大的火苗，灯芯结了黑花。张女这一年，大约就是靠这些东西熬过长夜的。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过药碗，药渣已经冷透。灯影在碗沿轻轻一晃，与床帷后那一点旧羽的影子遥相呼应。',
      },
    },
  ],

  residents: [
    {
      id: 'zhangQi',
      name: '张琦',
      sprite: 'assets/objects/zhang-qi.png',
      rect: { x: 47.0, y: 36.5, w: 9.4, h: 48.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C01',
        text: '张琦愁眉不展：“小女这病已近一年。白日里饮食起居都如常，可一到入夜，便哀痛不止，问她哪里痛，她也说不出。只求更深夜静时，能少疼一会儿。”',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过张琦，依旧是个愁苦的凡人，没有半分妖气。他身后的灯影很稳，只有提及女儿夜里哭声时，声音微微发颤。',
      },
    },
    {
      id: 'zhangDaughter',
      name: '张女',
      sprite: 'assets/objects/zhang-daughter.png',
      rect: { x: 33.0, y: 37.0, w: 8.4, h: 48.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C02',
        text: '张女面色苍白，白日里却还清醒。她说，每到夜里，床下总传来窸窣声，像有鸡在低低啼唤，又像有人在枕边含糊说话；天亮后便什么也没有了。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过张女，她身上并无妖气，只有久病之后的薄寒。她的目光不由自主地落向床下，仿佛那里藏着一年来所有的噩梦。',
      },
    },
  ],

  spirits: [
    {
      id: 'oldRooster',
      name: '戴冠郎',
      sprite: 'assets/objects/spirit-rooster.png',
      rect: { x: 22.0, y: 60.5, w: 13.0, h: 27.5 },
      mirror: {
        speaker: '古镜',
        clueId: 'C04',
        text: '镜光照向张女床下：一只老雄鸡的墨影蜷伏在那里，鸡冠赤红如戴一顶小冠，旧羽黯淡，尾端散成灰烟。张女在镜光里颤声唤道：“戴冠郎……”',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '夜哭之女',
      category: 'normal',
      source: '张琦',
      essential: true,
      description:
        '张女病了近一年：白日如常，入夜便哀痛不止，连自己也说不清痛在何处。',
    },
    {
      id: 'C02',
      title: '夜中之声',
      category: 'normal',
      source: '张女',
      essential: true,
      description:
        '张女夜里总听见床下有窸窣声，像鸡在低低啼唤，又像有人在枕边说话；天亮后便消失。',
    },
    {
      id: 'C03',
      title: '空了的鸡舍',
      category: 'normal',
      source: '院角鸡舍',
      essential: true,
      description:
        '张家养了七八年的老雄鸡已数日不见；鸡舍空着，草窝边落着灰褐色旧羽，食槽早已冷了。',
    },
    {
      id: 'C04',
      title: '戴冠郎',
      category: 'mirror',
      source: '张女床下',
      essential: true,
      description:
        '镜中床下蜷着一只老雄鸡的墨影，鸡冠赤红如冠；张女唤它“戴冠郎”。',
    },
  ],

  /**
   * 收齐张琦与张女两条肉眼线索后入夜。
   * 张宅灯暗，镜中才照得见床下那只旧鸡。
   */
  encounter: {
    trigger: ['C01', 'C02'],
    darken: true,
    toastSeal: '夜',
    toastLabel: '入夜',
    toastTitle: '戴冠夜啼',
    toastDetail: '张女床下有异声',
    nudgeAria: '张女床下有异声，请拨动古镜照见戴冠郎',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '入夜，张宅的灯渐次暗下去。院外风过空鸡舍，草叶沙沙作响，像有谁拖着旧羽走过。',
      },
      {
        speaker: '张女',
        tone: 'guest',
        text: '……戴冠郎……又在床下了……',
      },
      {
        speaker: '王勣',
        tone: 'wang',
        text: '镜中似有禽鸟的气息。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜匣微凉。照向她的床下。',
      },
    ],
  },

  puzzle: {
    required: ['C01', 'C02', 'C03', 'C04'],
    kicker: '推镜定论',
    title: '戴冠夜啼',
    lead: '夜哭的源头藏在女儿床下。请分别落印，定下戴冠郎的真形与藏身之处。',
    initialFeedback: '请选定真形与藏身之处，再行落印。',
    evidence: ['C01', 'C02', 'C03', 'C04'],
    targets: [
      {
        id: 'daiguan',
        name: '戴冠郎',
        seal: '冠',
        epithet: '夜夜啼唤 · 鸡鸣非时',
        options: [
          { id: 'rooster', label: '老雄鸡', sub: '张家养了七八年，旧羽黯淡' },
          { id: 'fox', label: '千岁老狸', sub: '华山府君庙前，旧日狐影' },
          { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
          { id: 'xiao', label: '山魈', sub: '独足夜啼，出没山谷' },
        ],
      },
      {
        id: 'lair',
        name: '藏身之处',
        seal: '藏',
        epithet: '夜哭所向 · 镜中一影',
        options: [
          { id: 'underbed', label: '女儿床下', sub: '床帷低垂，旧羽落尘' },
          { id: 'coop', label: '张家鸡舍', sub: '空置数日，食槽已冷' },
          { id: 'well', label: '院中古井', sub: '夜有回声，冷气上涌' },
          { id: 'altar', label: '堂屋供桌', sub: '香火已冷，灯影摇动' },
        ],
      },
    ],
    answer: { daiguan: 'rooster', lair: 'underbed' },
    wrong: [
      '“戴冠”说的是鸡冠。张家的老雄鸡已数日不见，别把它认成山野妖怪。',
      '鸡舍空着，旧羽却落在女儿房门边；镜中那道影子也不在院井或供桌旁。',
      '张女夜夜听见的不是外来的鬼，而是家里养了七八年的旧鸡。再看一看床下。',
    ],
    successMessage: '镜光定处，戴冠郎中；床下旧影，再无啼声。',
    stamp: '照夜',
    submitLabel: '落印定论',
  },

  ending: {
    kicker: '第二回 · 张琦夜啼',
    title: '夜尽天明',
    mirrorAlt: '照见过旧鸡真形的古镜',
    lines: [
      '镜光落在床下，一只老雄鸡伏在那里，已无声息。鸡冠还带着一点赤色，像一顶摘不下来的旧冠。',
      '张女当夜睡得安稳。张琦守在床前，听见女儿均匀的呼吸，才终于松了一口气。',
      '那只鸡养了七八年，是张女自幼看惯的旧物；它曾夜夜在床下啼唤，却没有人想到家里最熟悉的东西会成为女儿的病根。',
      '王勣收镜，往丰城去。天色将明，院角的空鸡舍里落了一层薄露。',
    ],
    truth: [
      { name: '戴冠郎', seal: '冠', form: '老雄鸡' },
      { name: '藏身之处', seal: '藏', form: '女儿床下' },
    ],
    endSeal: '明',
    endMark: '第二关 · 已通',
    replayLabel: '再入张宅',
    exitLabel: '返回卷首',
  },
};

export default ZHANGQI_LEVEL;
