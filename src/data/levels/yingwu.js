/**
 * 第四回 · 鹦鹉旧事
 * ------------------------------------------------------------------
 * 剧情依据：《古镜记》「长乐坡程雄家婢鹦鹉」条。
 * 本章是王勣赴庐山途中，古镜示现的旧忆：大业七年，王度借宿程雄家，
 * 新婢鹦鹉见镜叩首，自陈华山千岁老狸，求收镜尽醉，以人形而终。
 *
 * 本文件只存放数据：坐标均为相对 16:9 舞台的百分比。
 */
export const YINGWU_LEVEL = {
  id: 'yingwu',
  chapter: '第四回',
  chapterLatin: 'CHAPTER IV',
  title: '鹦鹉旧事',
  subtitle: '长乐坡 · 大业七年旧忆',
  place: '程雄宅（旧忆）',
  sealChar: '忆',
  menu: {
    startKicker: '旧忆',
    startLabel: '入镜旧忆',
    tag: '旧忆关',
  },
  images: {
    background: 'assets/backgrounds/yingwu-house-mirror.png',
    mirror: 'assets/objects/ancient-mirror.png',
    mirrorAwake: 'assets/objects/ancient-mirror-awake.png',
  },
  music: 'assets/audio/yingwu-house.mp3',

  intro: {
    chapter: '第四回',
    title: '鹦鹉旧事',
    date: '大业七年六月 · 长乐坡',
    lines: [
      '李府事了，王勣携镜往庐山去。夜宿途中，古镜忽然泛起一层冷意，镜面里浮出长乐坡的旧宅。',
      '大业七年六月，兄长王度从河东归长安，借宿程雄家。新寄住的婢女鹦鹉一见到古镜，便叩头流血，说自己不敢住在镜光里。',
    ],
    footnote: '据《古镜记》所载 · 长乐坡程雄家婢鹦鹉，自陈千岁老狸，醉歌而化',
    action: '入镜旧忆',
  },

  objectives: {
    explore: '细查旧忆，问明鹦鹉的来历',
    event: '旧镜逼问，且听鹦鹉自陈',
    mirror: '轻点镜中被缚的老狸，解开缠住她的旧线',
    deduce: '关键线索已齐，打开线索册推镜定论',
    done: '醉歌已歇，旧忆归尘',
  },

  hint: {
    start: '点击旧忆中的可疑之处',
    trace: '右上角「寻迹」可显露调查点',
  },

  spotsLabel: '旧忆中的调查点',

  leave: {
    title: '暂别旧忆？',
    text: '此时归卷，本回尚未完成的调查与线索不会保留。',
    sub: '镜中旧宅未散，鹦鹉还在等那场酒。',
  },

  hotspots: [
    {
      id: 'wineTable',
      name: '酒案与行囊',
      kind: 'environment',
      rect: { x: 55.5, y: 58.0, w: 20.0, h: 20.0 },
      normal: {
        speaker: '王度',
        clueId: 'C03',
        text: '桌上摆着一只旧镜匣，门边搁着旧客留下的行囊，积了薄尘；鹦鹉似乎不像是怕死，倒像在等一场迟来的酒。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过旧镜匣，匣中铜镜泛着冷光。这间旧宅里，最沉静的东西反倒不是酒，是那个早已认命的婢女。',
      },
    },
  ],

  residents: [
    {
      id: 'chengXiong',
      name: '程雄',
      sprite: 'assets/objects/cheng-xiong.png',
      // 旧宅主人立在厅堂左侧，避开中间酒案与右侧鹦鹉
      rect: { x: 21.5, y: 37.0, w: 10.4, h: 50.0 },
      normal: {
        speaker: '王度',
        clueId: 'C02',
        text: '程雄说，两个月前，一位客人带着病重的婢女从东边来，将她寄留在此，说“回来再取”；可从此之后，那人再也没有回来。他也不知道这婢女的来历。',
      },
      mirror: {
        speaker: '古镜',
        text: '镜光照过程雄，他是个寻常凡人，眉心只有几分收留来路不明之人的不安。他身后的酒案空着大半，像只等着某位不归的旧客。',
      },
    },
    {
      id: 'yingwu',
      name: '鹦鹉',
      sprite: 'assets/objects/yingwu.png',
      // 只在肉眼旧忆中显露人形；镜中由真形替代
      modes: ['normal'],
      rect: { x: 39.5, y: 35.5, w: 9.0, h: 51.0 },
      normal: {
        speaker: '王度',
        clueId: 'C01',
        text: '王度将整冠履，引镜自照。鹦鹉远远看见镜光，立刻跪倒在地，叩头流血，一叠声只说：“不敢住。”',
      },
    },
  ],

  spirits: [
    {
      id: 'laoLi',
      name: '镜中老狸',
      capture: 'fox',
      sprite: 'assets/capture/fox/fox-tied.png',
      resolve: {
        untied: 'assets/objects/spirit-fox.png',
        human: 'assets/objects/yingwu.png',
      },
      rect: { x: 34.5, y: 45.0, w: 16.8, h: 38.0 },
      mirror: {
        speaker: '古镜',
        clueId: 'C04',
        text: '镜光照出她的真形：一只灰白老狸伏在灯影里，长尾盘绕，双眼清明而疲倦。缠在她身上的红线一根根解开，五段旧忆也随之散去。',
      },
    },
  ],

  clues: [
    {
      id: 'C01',
      title: '见镜叩首',
      category: 'normal',
      source: '鹦鹉',
      essential: true,
      description:
        '鹦鹉一见古镜便叩头流血，连声说“不敢住”。她似乎早已知道自己逃不开这面镜子。',
    },
    {
      id: 'C02',
      title: '旧客寄婢',
      category: 'normal',
      source: '程雄',
      essential: true,
      description:
        '两个月前，有位客人带着病重的鹦鹉从东边来，将她寄留程雄家，说回来再取，从此没有再来。',
    },
    {
      id: 'C03',
      title: '旧客行囊',
      category: 'normal',
      source: '酒案与行囊',
      essential: false,
      description:
        '旧客的行囊积了薄尘；桌上摆着旧镜匣，鹦鹉不像怕死，倒像在等一场酒。',
    },
    {
      id: 'C04',
      title: '镜中老狸',
      category: 'mirror',
      source: '镜中鹦鹉',
      essential: true,
      description:
        '镜中显出灰白老狸的真形：长尾盘绕，双眼清明而疲倦。她只求王度收镜，让她以人形尽醉而终。',
    },
  ],

  /**
   * 收齐见镜叩首与旧客寄婢后，王度以镜逼问。
   * 她不再躲，只把身世与最后的请求说完。
   */
  encounter: {
    trigger: ['C01', 'C02'],
    autoMirror: true,
    toastSeal: '旧',
    toastLabel: '镜中旧忆',
    toastTitle: '镜中老狸',
    toastDetail: '她自陈身世',
    nudgeAria: '古镜已自动照见，轻点镜中被缚的老狸解开旧线',
    lines: [
      {
        speaker: '旁白',
        tone: 'narrator',
        text: '王度把镜子移近。鹦鹉不再后退，她伏在地上，像终于等到了这一天。',
      },
      {
        speaker: '鹦鹉',
        tone: 'guest',
        text: '我本是华山府君庙前长松下千岁老狸。府君追捕，我逃到河渭之间，做过人的义女，嫁过人，也被劫走过，最后被寄留在程雄家。',
      },
      {
        speaker: '王度',
        tone: 'wang',
        text: '你既已变成人形，可曾害过谁？',
      },
      {
        speaker: '鹦鹉',
        tone: 'guest',
        text: '变形事人，非有害也。王公若肯信我，便请把镜子收入匣中，允我饮尽这一场酒，以人形去吧。',
      },
      {
        speaker: '古镜',
        tone: 'mirror',
        text: '镜面微冷。她的旧事像五根红线，一层层缠在身上。',
      },
    ],
  },

  puzzle: {
    required: ['C01', 'C02', 'C04'],
    kicker: '推镜定论',
    title: '镜中老狸',
    lead: '旧镜照见的不是恶鬼。请分别落印，定下她的真形与所求。',
    initialFeedback: '请选定镜中真形与她所求，再行落印。',
    evidence: ['C01', 'C02', 'C04'],
    targets: [
      {
        id: 'mirrorForm',
        name: '镜中真形',
        seal: '狸',
        epithet: '灰白长尾 · 清明双眼',
        options: [
          { id: 'fox', label: '千岁老狸', sub: '华山府君庙前，旧日狐影' },
          { id: 'ape', label: '白毛老猿', sub: '嵩山旧客，已化形伏诛' },
          { id: 'weasel', label: '鼠狼', sub: '身形细长，夜入人家' },
          { id: 'xiao', label: '山魈', sub: '独足夜啼，出没山谷' },
        ],
      },
      {
        id: 'wish',
        name: '她所求',
        seal: '愿',
        epithet: '镜匣将合 · 旧酒未冷',
        options: [
          { id: 'drink', label: '缄镜尽醉，以人形而终', sub: '收起古镜，饮尽最后一场酒' },
          { id: 'flee', label: '放她逃出程家', sub: '远走他乡，不再为人' },
          { id: 'stay', label: '求王度收留，长伴镜侧', sub: '以婢女之身，侍奉古镜' },
          { id: 'revenge', label: '借旧客之手，报复程雄', sub: '将收留她的人一并拖入旧怨' },
        ],
      },
    ],
    answer: { mirrorForm: 'fox', wish: 'drink' },
    wrong: [
      '她不是嵩山白猿，也不是东墙三影。镜中那位长尾灰白、双眼清明，是《古镜记》里的千岁老狸。',
      '她若想逃，早在旧客离去时就走了。她要的是收起古镜，饮尽一场酒，以人形而终。',
      '她求的不是报复，也不是长伴镜侧。听她最后那句：只求收镜，让她以人形尽醉而终。',
    ],
    successMessage: '真形已明，所求已定。镜匣将合，旧酒尚温。',
    stamp: '照心',
    submitLabel: '落印照心',
  },

  ending: {
    kicker: '第四回 · 鹦鹉旧事',
    title: '醉影归尘',
    mirrorAlt: '照见过千岁老狸真形的古镜',
    lines: [
      '王度依她所求，将古镜收入匣中，又命人取酒。',
      '鹦鹉接过酒盏，一饮而尽；她起身起舞，唱着：“宝镜宝镜，哀哉予命！自我离形，而今几姓？”',
      '“生虽可乐，死必不伤。何为眷恋，守此一方！”',
      '歌罢，她再拜于地。镜光里，她仍是鹦鹉的人形，没有再化作老狸，只最后望了一眼这间旧宅，便散作微尘。',
      '旧忆到此收束。镜面恢复清冷；王勣收回目光，山雾里已能望见庐山的轮廓。',
    ],
    truth: [
      { name: '镜中真形', seal: '狸', form: '千岁老狸' },
      { name: '她所求', seal: '愿', form: '缄镜尽醉而终' },
    ],
    endSeal: '散',
    endMark: '第四关 · 已通',
    replayLabel: '再入旧忆',
    exitLabel: '返回卷首',
  },
};

export default YINGWU_LEVEL;
