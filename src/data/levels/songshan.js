/**
 * 第一回 · 嵩山石堂
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》广播剧「游历见闻」——王勣夜宿嵩山少室石堂，
 * 二更后遇山公、毛生；开镜照之，天亮时矮者化绿毛龟、瘦者化白毛猿。
 *
 * 本文件只存放数据：场景坐标（百分比）、调查文案、线索、事件、谜题与结局。
 * 坐标均为相对底图 16:9 显示区域的百分比，缩放时随场景一起变化。
 */
export const SONGSHAN_LEVEL = {
  id: 'songshan',
  chapter: '第一回',
  chapterLatin: 'CHAPTER I',
  title: '嵩山石堂',
  subtitle: '大业十三年 · 夏六月',
  place: '嵩山少室 · 山岩石堂',
  sealChar: '照',
  menu: {
    startKicker: '入山',
    startLabel: '推门入堂',
    tag: '教学关',
  },
  images: {
    background: 'assets/backgrounds/songshan-hall.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },
  music: 'assets/audio/songshan-hall.mp3',

  intro: {
    chapter: '第一回',
    title: '嵩山石堂',
    date: '大业十三年 · 夏六月',
    lines: [
      '王勣辞别兄长，携镜远游。日暮行至嵩山少室，山岩间现出一间石堂，堪堪容得三五人歇脚。',
      '他卸下行囊，将镜匣放在身侧。山风穿堂，烛火忽明忽暗——像有什么东西，正从夜色里慢慢靠近。',
    ],
    footnote: '据《古镜记》所载 · 王勣夜宿石堂，二更后遇山公、毛生',
    action: '推门入堂',
  },

  objectives: {
    explore: '细查石堂，寻出不寻常的痕迹',
    event: '二更已至，且听来人言语',
    mirror: '拨动古镜，照见来客与石堂的真形',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '石堂已明，尘埃落定',
  },

  hint: {
    start: '点击堂中可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '石堂中的调查点',

  leave: {
    title: '暂别石堂？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '山风未歇，二更的来客也许还在等你。',
  },

  /**
   * 环境调查点。
   * normal / mirror 分别对应「肉眼所见」与「古镜所见」。
   * 有 clueId 的动作会录入线索；没有 clueId 的动作只给调查反馈。
   */
  hotspots: [
    {
      id: 'gate',
      name: '左侧山门',
      kind: 'environment',
      rect: { x: 2.4, y: 22, w: 22.5, h: 49 },
      normal: {
        speaker: '王勣',
        clueId: 'C01',
        text: '石阶上的青苔留着新鲜水迹，像是有什么从湿处一路爬来。夜风穿林，远处隐约传来一轻一重的脚步声。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光掠过石阶。水迹、苔痕、松影，皆如肉眼所见，并无异物。',
      },
    },
    {
      id: 'lamp',
      name: '长明灯',
      kind: 'environment',
      rect: { x: 39.6, y: 38.5, w: 8.0, h: 28.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C02',
        text: '灯油尚温，火舌却总向东南偏斜，仿佛被什么气息牵引。堂外分明无风。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C06',
        text: '镜中灯火照出两道拖长的影子：一道瘦高，一道矮阔，皆不似人形，正从堂外的夜色里缓缓靠近。',
      },
    },
    {
      id: 'relief',
      name: '石壁浮雕',
      kind: 'environment',
      rect: { x: 52.5, y: 8.0, w: 28.5, h: 38.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C04',
        text: '石壁浮雕上，日月并悬，梵像低眉。云纹深处似有兽形蜷伏，却被苔痕遮去大半，看不真切。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C08',
        text: '镜光漫过石壁，云纹竟如活了一般：一头白猿踞于松间，一只老龟伏在石下。一踞一伏，仿佛正与堂中某物遥遥相应。',
      },
    },
    {
      id: 'altar',
      name: '供桌与香炉',
      kind: 'environment',
      rect: { x: 49.0, y: 38.5, w: 33.0, h: 33.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C03',
        text: '供桌上并排放着两只粗陶盏，盏中清水未动，却已浮起细尘。桌下，散落着几缕白色长毛。',
      },
      mirror: {
        speaker: '古镜',
        clueId: 'C07',
        text: '镜光落进茶盏，水面映出的不是两张人脸：左盏里是一道白毛覆臂的长影，右盏里是一枚青绿厚重的背甲。',
      },
    },
    {
      id: 'cabinet',
      name: '右隅器物架',
      kind: 'environment',
      rect: { x: 82.0, y: 29.5, w: 15.5, h: 43.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C05',
        text: '架上青瓷瓶积着薄灰，唯瓶口湿润，带一点河泥的腥气。仿佛不久前，有什么东西在此停留过。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜中架上器物仍旧，青瓷瓶里空空如也。只有瓶口那点湿意，像被什么带进了堂中。',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '阶上水迹',
      category: 'normal',
      source: '左侧山门',
      essential: true,
      description:
        '石阶青苔上留着新鲜水迹，像有什么从湿处一路爬来。夜风里，远处隐约传来一轻一重的脚步声。',
    },
    {
      id: 'C02',
      title: '偏斜的灯火',
      category: 'normal',
      source: '长明灯',
      essential: false,
      description: '灯油尚温，堂外无风，火舌却总向东南偏斜，仿佛被什么气息牵引。',
    },
    {
      id: 'C03',
      title: '未动的两盏茶',
      category: 'normal',
      source: '供桌与香炉',
      essential: true,
      description:
        '供桌上并排放着两只粗陶盏，清水未动却已浮尘；桌下散落着几缕白色长毛。',
    },
    {
      id: 'C04',
      title: '云纹间的兽迹',
      category: 'normal',
      source: '石壁浮雕',
      essential: true,
      description:
        '日月并悬，梵像低眉；云纹深处似有兽形蜷伏，被苔痕遮去大半，看不真切。',
    },
    {
      id: 'C05',
      title: '瓶口的湿泥',
      category: 'normal',
      source: '右隅器物架',
      essential: false,
      description: '青瓷瓶积着薄灰，唯瓶口湿润，带着一点河泥的腥气。',
    },
    {
      id: 'C06',
      title: '壁上的长影',
      category: 'mirror',
      source: '长明灯',
      essential: false,
      description:
        '镜中灯火照出两道拖长的影子：一道瘦高，一道矮阔，皆不似人形，正从堂外夜色里缓缓靠近。',
    },
    {
      id: 'C07',
      title: '盏中倒影',
      category: 'mirror',
      source: '供桌与香炉',
      essential: false,
      description:
        '镜中茶盏映不出人脸：左盏是一道白毛覆臂的长影，右盏是一枚青绿厚重的背甲。',
    },
    {
      id: 'C08',
      title: '白猿与玄龟',
      category: 'mirror',
      source: '石壁浮雕',
      essential: true,
      description:
        '镜光漫过石壁，云纹如活：一头白猿踞于松间，一只老龟伏在石下，一踞一伏，仿佛与堂中某物遥遥相应。',
    },
    {
      id: 'C09',
      title: '山公的袖口',
      category: 'normal',
      source: '山公',
      essential: false,
      description: '山公自称久居此山，袖口却沾着松针与白毛；手指微蜷，像随时要攀住什么。',
    },
    {
      id: 'C10',
      title: '镜中白影',
      category: 'mirror',
      source: '山公',
      essential: true,
      description:
        '镜光一照，山公瘦高的身影佝偻下去：长臂垂过膝头，白毛覆体，眉须皆白。那已经不像人的轮廓。',
    },
    {
      id: 'C11',
      title: '毛生的湿痕',
      category: 'normal',
      source: '毛生',
      essential: false,
      description: '毛生总往潮湿的墙角看，鞋底留下一道湿痕，带着薄薄青苔。',
    },
    {
      id: 'C12',
      title: '镜中青甲',
      category: 'mirror',
      source: '毛生',
      essential: true,
      description:
        '镜光一照，毛生矮阔的身影里隆起一枚圆厚背甲，甲缝生着青苔般的绿毛，头颈缓缓缩入衣领。',
    },
  ],

  /**
   * 事件：收齐三条肉眼线索后，二更来人。
   * 两位来客的墨影在事件对白结束后现身，并成为新的调查点。
   */
  encounter: {
    trigger: ['C01', 'C03', 'C04'],
    toastSeal: '客',
    toastLabel: '二更',
    toastTitle: '不速之客至',
    toastText: '堂中多了两位借宿的来客',
    toastDetail: '来客现身',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '二更过后，堂外忽然传来一轻一重两道脚步声。',
      },
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '来人一瘦高一矮阔：一个须眉皆白、身形瘦削，自称山公；一个面阔长眉、通体黑矮，自称毛生。',
      },
      {
        speaker: '山公',
        tone: 'guest',
        text: '夜深山冷，老朽山公，与这位毛生想借石堂一宿，不知可否方便？',
      },
      {
        speaker: '毛生',
        tone: 'guest',
        text: '叨扰了。',
      },
      {
        speaker: '王勣',
        tone: 'wang',
        text: '荒山野径，二位来得倒巧。请便。',
      },
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '二人坐下闲谈，话里却总像藏着别的意思，不似凡人。王勣不动声色，将手按在镜匣上。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜匣微凉。此时开匣照镜，或能看见肉眼难辨之物——尤其是这两位来客，与那面石壁。',
      },
    ],
    visitors: [
      {
        id: 'shanGong',
        name: '山公',
        capture: 'shan',
        sprite: {
          normal: 'assets/objects/visitor-shan.png',
          awake: 'assets/objects/visitor-shan-awake.png',
        },
        rect: { x: 23.85, y: 47.95, w: 11.48, h: 30.6 },
        normal: {
          speaker: '山公',
          clueId: 'C09',
          text: '“山中岁月长，老朽最怕的，倒是这人间灯火。”他说话时，袖口露出几缕白毛，手指不自觉地蜷曲，像随时要攀住什么。',
        },
        mirror: {
          speaker: '古镜',
          clueId: 'C10',
          text: '镜光一照，山公瘦高的身影佝偻下去：长臂垂过膝头，白毛覆体，眉须皆白。那已经不像人的轮廓。',
        },
      },
      {
        id: 'maoSheng',
        name: '毛生',
        capture: 'mao',
        sprite: {
          normal: 'assets/objects/visitor-mao.png',
          awake: 'assets/objects/visitor-mao-awake.png',
          // 源图的龟形内容比常态人物更靠上，镜像切换时下移，让两者脚底/腹底落在同一基线
          awakeShiftY: '15.064%',
        },
        rect: { x: 32.24, y: 52.32, w: 9.83, h: 26.2 },
        normal: {
          speaker: '毛生',
          clueId: 'C11',
          text: '“石堂甚好，只是少了些水汽。”他笑了笑，鞋底在青石上留下一道湿痕，带着薄薄青苔。',
        },
        mirror: {
          speaker: '古镜',
          clueId: 'C12',
          text: '镜光一照，毛生矮阔的身影里隆起一枚圆厚背甲，甲缝生着青苔般的绿毛，头颈缓缓缩入衣领。',
        },
      },
    ],
  },

  puzzle: {
    required: ['C01', 'C03', 'C04', 'C08', 'C10', 'C12'],
    kicker: '推镜定论',
    title: '二人真形',
    lead: '镜光已经照见端倪。请分别落印，定下山公与毛生的真形。',
    initialFeedback: '请分别选定二人真形，再行落印。',
    targets: [
      {
        id: 'shan',
        name: '山公',
        seal: '山',
        epithet: '瘦高 · 须眉皆白',
        options: [
          { id: 'ape', label: '白毛老猿', sub: '长臂过膝，白毛覆体' },
          { id: 'turtle', label: '绿毛老龟', sub: '背甲青绿，头颈缩伏' },
          { id: 'xiao', label: '山魈', sub: '独足而行，夜啼山谷' },
          { id: 'pine', label: '古松精', sub: '枝干化形，藏身林莽' },
        ],
      },
      {
        id: 'mao',
        name: '毛生',
        seal: '毛',
        epithet: '矮阔 · 长眉白须',
        options: [
          { id: 'turtle', label: '绿毛老龟', sub: '背甲青绿，头颈缩伏' },
          { id: 'ape', label: '白毛老猿', sub: '长臂过膝，白毛覆体' },
          { id: 'gecko', label: '守宫', sub: '暗处伏行，断尾求生' },
          { id: 'fox', label: '千岁老狸', sub: '幻化人形，藏迹市井' },
        ],
      },
    ],
    answer: { shan: 'ape', mao: 'turtle' },
    wrong: [
      '墨印未定，镜光未凝。再看一眼石壁：云纹里是「白猿踞松，玄龟伏石」。',
      '镜中所见不会有错：一位白毛覆体、长臂过膝；一位背甲青绿、头颈缩伏。莫把二者颠倒了。',
      '山公瘦高，毛生矮阔；一踞一伏，各有其形。再翻一翻线索册，把镜中线索对一对。',
    ],
    successMessage: '镜光凝定，真形毕现。',
    stamp: '照破',
    submitLabel: '落印定论',
  },

  ending: {
    kicker: '第一回 · 嵩山石堂',
    title: '镜光照破',
    lines: [
      '你掀开镜匣，一泓清光漫过石堂。',
      '山公与毛生避无可避，身形在镜光中渐渐分明。',
      '天亮时，矮的化成绿毛龟，瘦的化成白毛猿，都已死了。',
      '石堂复归寂静。王勣收镜入匣，推门走入晨雾。',
    ],
    truth: [
      { name: '山公', form: '白毛老猿' },
      { name: '毛生', form: '绿毛老龟' },
    ],
    endSeal: '完',
    endMark: '第一关 · 已通',
    replayLabel: '再探石堂',
    exitLabel: '返回卷首',
  },
};

export default SONGSHAN_LEVEL;
