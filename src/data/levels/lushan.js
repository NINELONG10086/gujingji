/**
 * 第三回 · 庐山别镜（终章）
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》广播剧「庐山苏宾」至「紫珍别去」段落。
 * 苏宾点破古镜来历与镜中灵紫珍；王勣最后一次拨镜，与紫珍道别。
 * 终章只做收束：极简调查、单目标落印、空镜卷末，不新增战斗或第二场景。
 *
 * 本文件只存放数据：坐标均为相对 16:9 舞台的百分比。
 */
export const LUSHAN_LEVEL = {
  id: 'lushan',
  chapter: '第三回',
  chapterLatin: 'CHAPTER III',
  title: '庐山别镜',
  subtitle: '庐山 · 黄昏至入夜',
  place: '庐山草堂',
  sealChar: '别',
  menu: {
    startKicker: '终章',
    startLabel: '入庐山草堂',
    tag: '终章',
  },
  images: {
    background: 'assets/backgrounds/lushan-cottage.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },

  intro: {
    chapter: '第三回',
    title: '庐山别镜',
    date: '庐山 · 黄昏至入夜',
    lines: [
      '李府事了，王勣携镜北归。行至庐山，山雾深处有人煮茶相候——正是来信相邀的处士苏宾。',
      '苏宾不问来意，只将茶盏推过来：“你这一路，龟猿、鼠狼、守宫，都伏了你的镜子。可你有没有想过，这镜子为什么能伏它们？”',
    ],
    footnote: '据《古镜记》所载 · 庐山处士苏宾问镜，紫珍别去，镜归空匣',
    action: '推门入草堂',
  },

  objectives: {
    explore: '细查草堂，听苏宾说破古镜来历',
    event: '茶烟渐起，且听苏宾问镜',
    mirror: '拨动古镜，照见镜中灵',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '镜去人归，全剧终',
  },

  hint: {
    start: '点击草堂中的可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '草堂中的调查点',

  leave: {
    title: '暂别草堂？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '茶烟未散，镜中那一眼，也许还在等你。',
  },

  hotspots: [
    {
      id: 'divination',
      name: '案上卦简',
      kind: 'environment',
      rect: { x: 44.5, y: 67.5, w: 20.5, h: 17.5 },
      normal: {
        speaker: '王勣',
        clueId: 'C02',
        text: '案上摊着一卷竹简，几枚卦签压在简边。简上写着“兵气起于四方，王室如毁”；窗外暮色正沉，山间却无风。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过竹简，墨字依旧，卦签却像被什么轻轻拨乱。镜中茶烟斜斜升起，草堂里静得只听见炭火轻响。',
      },
    },
    {
      id: 'teaStove',
      name: '茶炉',
      kind: 'environment',
      rect: { x: 75.0, y: 61.0, w: 18.0, h: 23.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C03',
        text: '炭火正红，小釜里的水沸着，白汽顺着壶嘴升起。案上摆着两只茶盏——他等的不是一个人。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜中炭火仍是红的，茶烟却像凝在半空。两只茶盏一前一后，仿佛其中一只正等一位看不见的客人。',
      },
    },
  ],

  residents: [
    {
      id: 'suBin',
      name: '苏宾',
      sprite: 'assets/objects/su-bin.png',
      // 站在茶案左侧，身体自然朝向右侧的王勣与镜中灵，避开茶案桌面穿插
      rect: { x: 24.91, y: 40.5, w: 10.18, h: 51.0 },
      normal: {
        speaker: '王勣',
        clueId: 'C01',
        text: '苏宾立在茶案旁，神色安然，像早已知晓王勣会来。他道：“此镜是天地精气所钟，神物不久居人间；镜中还有一位镜灵，名唤紫珍。”',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过苏宾，他清瘦的身影仍是凡人模样，没有半分妖气。茶烟在他袖边缓缓散开，他抬眼望向镜中，像早就在等她出现。',
      },
    },
  ],

  spirits: [
    {
      id: 'zizhen',
      name: '镜中灵',
      sprite: 'assets/objects/spirit-zizhen.png',
      // 悬在茶案后方，与左侧苏宾相对；只凝实一半，作为镜中显形
      rect: { x: 46.42, y: 20.0, w: 21.17, h: 61.0 },
      mirror: {
        speaker: '古镜',
        clueId: 'C04',
        text: '镜光之中，一道身影缓缓显形：龙首蛇身，头戴朱冠，身披紫服，面目隐在墨色与冷光里，只有一双眼睛温和而疲惫，仿佛已等了很久。',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '神物不久居人间',
      category: 'normal',
      source: '苏宾',
      essential: true,
      description:
        '苏宾说破古镜来历：此镜是天地精气所钟，神物不久居人间；镜中还有一位镜灵，名唤紫珍。',
    },
    {
      id: 'C02',
      title: '案上的卦简',
      category: 'normal',
      source: '案上卦简',
      essential: true,
      description:
        '案上竹简写着“兵气起于四方，王室如毁”；卦签压在简边，窗外暮色沉沉，山间无风。',
    },
    {
      id: 'C03',
      title: '待客的茶',
      category: 'normal',
      source: '茶炉',
      essential: false,
      description:
        '炭火正红，小釜里的水沸着；案上却摆着两只茶盏——苏宾等的不是一个人。',
    },
    {
      id: 'C04',
      title: '镜中紫衣',
      category: 'mirror',
      source: '镜中灵',
      essential: true,
      description:
        '镜中现出一道龙头蛇身的身影：朱冠紫服，面目隐在墨色与冷光里，只有一双眼睛温和而疲惫，仿佛已等了很久。',
    },
  ],

  /**
   * 收齐苏宾与卦简两条肉眼线索后，苏宾把话说完，提示最后一次拨镜。
   * 苏宾不会变成怪物；镜中只显出一位前来道别的镜灵。
   */
  encounter: {
    trigger: ['C01', 'C02'],
    toastSeal: '镜',
    toastLabel: '问镜',
    toastTitle: '镜中有灵',
    toastDetail: '苏宾点破古镜来历',
    nudgeAria: '苏宾已点破古镜来历，请拨动古镜照见镜中灵',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '炭火轻爆，茶烟在草堂里缓缓升起。山外的暮色正一寸寸沉下来。',
      },
      {
        speaker: '苏宾',
        tone: 'guest',
        text: '王君，你这一路，龟猿、鼠狼、守宫，都伏了你的镜子。可你有没有想过，这镜子为什么能伏它们？',
      },
      {
        speaker: '苏宾',
        tone: 'guest',
        text: '此镜是天地精气所钟，神物不久居人间。如今天下将乱，大妖在人心、朝堂与刀兵之上，镜已照不过来。',
      },
      {
        speaker: '苏宾',
        tone: 'guest',
        text: '不如趁早北归。只是临走之前，你还是该见她一面——镜中那位镜灵，名唤紫珍。',
      },
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '王勣将手按在镜匣上。匣中微凉，像有什么东西，正隔着镜面静静等他。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜匣微凉。此时拨动古镜，或能照见镜中灵最后一眼。',
      },
    ],
  },

  puzzle: {
    required: ['C01', 'C02', 'C04'],
    kicker: '推镜定论',
    title: '最后一镜',
    lead: '镜光最后一次照进草堂。请落印，定下镜中灵的真名。',
    initialFeedback: '请选定镜中灵，再行落印。',
    evidence: ['C01', 'C02', 'C04'],
    targets: [
      {
        id: 'spirit',
        name: '镜中灵',
        seal: '灵',
        epithet: '龙头蛇身 · 朱冠紫服',
        options: [
          { id: 'zizhen', label: '紫珍', sub: '镜中灵，温和而疲惫' },
          { id: 'housheng', label: '侯生', sub: '赠镜之人，早已不在镜中' },
          { id: 'ape', label: '白毛老猿', sub: '嵩山旧客，已化形伏诛' },
          { id: 'turtle', label: '绿毛老龟', sub: '嵩山旧客，已化形伏诛' },
        ],
      },
    ],
    answer: { spirit: 'zizhen' },
    wrong: [
      '镜中灵不是旧日来客。细看那龙头蛇身、朱冠紫服的身影，再听一听苏宾方才的话。',
      '侯生赠镜，却早已不在镜中；白猿老龟也已伏诛。镜中这位，另有其名。',
      '苏宾说过：镜中住着一位镜灵。再看她的朱冠与紫服，落印不迟。',
    ],
    successMessage: '镜光温柔地收拢，镜中灵已得名。',
    stamp: '终',
    submitLabel: '落印定名',
  },

  ending: {
    kicker: '第三回 · 庐山别镜',
    title: '镜去人归',
    mirror: 'assets/objects/ancient-mirror-empty.png',
    mirrorEmpty: true,
    mirrorAlt: '镜去匣空的古镜与空镜匣',
    fullCluesLabel: '镜中已空',
    lines: [
      '紫珍的身影在镜光里缓缓淡去，草堂里只剩茶烟与山风。古镜的光一寸寸收拢，匣中再无声息。',
      '“宝镜宝镜，哀哉予命！自我离形，而今几姓？”',
      '“生虽可乐，死必不伤。何为眷恋，守此一方！”',
      '王勣收镜入匣。次日北归，将一路所见如实告知兄长王度。',
      '大业十三年七月十五，夜，镜去，匣中空空如也。',
    ],
    truth: [
      { name: '镜中灵', seal: '珍', form: '紫珍' },
      { name: '古镜', seal: '空', form: '镜去匣空' },
    ],
    endSeal: '空',
    endMark: '全剧终',
    replayLabel: '再入草堂',
    exitLabel: '返回卷首',
  },
};

export default LUSHAN_LEVEL;
